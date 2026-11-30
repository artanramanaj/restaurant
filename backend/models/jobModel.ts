import mongoose from "mongoose";
const { Schema, model } = mongoose;

const jobSchema = new Schema(
  {
    position: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    // "fixed" → a monthly amount in €, "negotiable" → salary by agreement
    salaryType: {
      type: String,
      enum: ["fixed", "negotiable"],
      default: "negotiable",
      required: true,
    },
    salary: { type: Number, min: 0 },
    // restaurant phone people can call for more information about the job
    contactPhone: { type: String, required: true, trim: true },
    // closed jobs stay visible by link but no longer accept applications
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const Job = model("Job", jobSchema);
export default Job;
