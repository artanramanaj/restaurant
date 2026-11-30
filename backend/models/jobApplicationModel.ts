import mongoose from "mongoose";
const { Schema, model } = mongoose;

const jobApplicationSchema = new Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
      index: true,
    },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    // stored filename inside private_uploads/cvs (never publicly served)
    cv: { type: String },
    // the applicant's original filename, used when an admin downloads the CV
    cvOriginalName: { type: String },
  },
  { timestamps: true },
);

const JobApplication = model("JobApplication", jobApplicationSchema);
export default JobApplication;
