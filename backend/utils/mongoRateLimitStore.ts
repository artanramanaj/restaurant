import crypto from "crypto";
import type {
  Store,
  Options,
  ClientRateLimitInfo,
} from "express-rate-limit";
import RateLimit from "../models/rateLimitModel.js";

/**
 * express-rate-limit store that keeps hit counts in MongoDB (via the app's
 * existing mongoose connection), so limits survive server restarts and are
 * shared between server instances.
 */
export class MongoRateLimitStore implements Store {
  prefix: string;
  localKeys = false;
  private windowMs = 24 * 60 * 60 * 1000;

  constructor(prefix: string) {
    this.prefix = prefix;
  }

  init(options: Options) {
    this.windowMs = options.windowMs;
  }

  // hash so no raw IP addresses end up in the database
  private hash(key: string) {
    return crypto
      .createHash("sha256")
      .update(`${this.prefix}:${key}`)
      .digest("hex");
  }

  private toInfo(doc: { totalHits: number; resetTime: Date } | null) {
    return doc
      ? { totalHits: doc.totalHits, resetTime: doc.resetTime }
      : undefined;
  }

  async get(key: string): Promise<ClientRateLimitInfo | undefined> {
    const doc = await RateLimit.findOne({
      key: this.hash(key),
      resetTime: { $gt: new Date() },
    }).lean();
    return this.toInfo(doc);
  }

  async increment(key: string): Promise<ClientRateLimitInfo> {
    const hashedKey = this.hash(key);

    // Atomic "increment, or start a new window if the old one has ended".
    // (The TTL index can leave an expired document around for up to ~60s,
    // so the expiry check has to happen here too.)
    const run = () => {
      const now = new Date();
      const windowEnded = {
        $lte: [{ $ifNull: ["$resetTime", new Date(0)] }, now],
      };
      return RateLimit.findOneAndUpdate(
        { key: hashedKey },
        [
          {
            $set: {
              totalHits: {
                $cond: [windowEnded, 1, { $add: ["$totalHits", 1] }],
              },
              resetTime: {
                $cond: [
                  windowEnded,
                  new Date(now.getTime() + this.windowMs),
                  "$resetTime",
                ],
              },
            },
          },
        ],
        { upsert: true, new: true, updatePipeline: true, lean: true },
      );
    };

    let doc;
    try {
      doc = await run();
    } catch (error: unknown) {
      // two first-ever requests raced on the upsert → the document exists now
      if ((error as { code?: number })?.code !== 11000) throw error;
      doc = await run();
    }

    return { totalHits: doc!.totalHits, resetTime: doc!.resetTime };
  }

  async decrement(key: string) {
    await RateLimit.updateOne(
      { key: this.hash(key), resetTime: { $gt: new Date() } },
      { $inc: { totalHits: -1 } },
    );
  }

  async resetKey(key: string) {
    await RateLimit.deleteOne({ key: this.hash(key) });
  }
}
