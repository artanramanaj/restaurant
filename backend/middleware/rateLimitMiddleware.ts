import rateLimit from "express-rate-limit";
import { StatusCodes } from "http-status-codes";
import { customError } from "./errorHandler.js";
import { MongoRateLimitStore } from "../utils/mongoRateLimitStore.js";

// Public job applications (no login needed): max 5 per IP per day.
// Counts are stored in MongoDB (collection "ratelimits"), so they survive
// server restarts and deploys; expired entries are removed automatically.
// NOTE: if the app runs behind a reverse proxy in production, set
// app.set("trust proxy", 1) in server.ts or every visitor shares one limit.
export const applyLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000, // 1 day
  limit: 5,
  store: new MongoRateLimitStore("job-apply"),
  // if the limiter's DB call fails, let the applicant through instead of erroring
  passOnStoreError: true,
  standardHeaders: "draft-8", // RateLimit headers tell the client when to retry
  legacyHeaders: false,
  handler: (req, res, next) =>
    next(
      new customError(
        "You can send at most 5 applications per day. Please try again tomorrow.",
        StatusCodes.TOO_MANY_REQUESTS,
        "TOO_MANY_REQUESTS",
      ),
    ),
});
