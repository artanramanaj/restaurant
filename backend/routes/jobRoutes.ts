import express from "express";
import {
  applyToJob,
  createJob,
  deleteApplication,
  deleteJob,
  downloadApplicationCV,
  getJob,
  getJobApplications,
  getJobs,
  getJobsAdmin,
  getTotalJobs,
  updateJob,
} from "../controllers/jobController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { uploadCV } from "../middleware/uploadMiddleware.js";
import { applyLimiter } from "../middleware/rateLimitMiddleware.js";
import validate from "../middleware/validate.js";
import { jobSchema, jobApplicationSchema } from "../validations/jobSchema.js";
const router = express.Router();

router
  .route("/")
  .get(getJobs)
  .post(protect, adminOnly, validate(jobSchema), createJob);
// admin routes (must stay above "/:id")
router.route("/admin").get(protect, adminOnly, getJobsAdmin);
router.route("/total").get(protect, adminOnly, getTotalJobs);
router
  .route("/applications/:applicationId")
  .delete(protect, adminOnly, deleteApplication);
router
  .route("/applications/:applicationId/cv")
  .get(protect, adminOnly, downloadApplicationCV);
router
  .route("/:id")
  .get(getJob)
  .put(protect, adminOnly, validate(jobSchema), updateJob)
  .delete(protect, adminOnly, deleteJob);
// public: anyone can apply, no account needed.
// The rate limiter runs first so blocked requests never write a CV to disk;
// multer must run before validate so req.body is filled from the form.
router
  .route("/:id/apply")
  .post(
    applyLimiter,
    uploadCV.single("cv"),
    validate(jobApplicationSchema),
    applyToJob,
  );
router
  .route("/:id/applications")
  .get(protect, adminOnly, getJobApplications);

export default router;
