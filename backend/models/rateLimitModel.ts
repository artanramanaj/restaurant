import mongoose from "mongoose";
const { Schema, model } = mongoose;

// One document per limited client (e.g. per IP for job applications).
const rateLimitSchema = new Schema({
  // sha256 of "<prefix>:<client key>" — the raw IP is never stored
  key: { type: String, required: true, unique: true },
  totalHits: { type: Number, required: true, default: 0 },
  // when the current window ends; MongoDB's TTL monitor deletes the document
  // shortly after this time (it runs about once a minute)
  resetTime: { type: Date, required: true, index: { expires: 0 } },
});

const RateLimit = model("RateLimit", rateLimitSchema);
export default RateLimit;
