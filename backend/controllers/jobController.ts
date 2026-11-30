import Job from "../models/jobModel.js";
import JobApplication from "../models/jobApplicationModel.js";
import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import mongoose from "mongoose";
import path from "path";
import fs from "fs";
import { customError } from "../middleware/errorHandler.js";
import { CV_DIR } from "../middleware/uploadMiddleware.js";
import asyncHandler from "express-async-handler";

// ─── helpers ─────────────────────────────────────────────────────────────────

const getPagination = (req: Request, defaultLimit: number) => {
  const limit = Math.min(Number(req.query.limit) || defaultLimit, 50);
  const page = Math.max(Number(req.query.page) || 1, 1);
  return { limit, page, skip: (page - 1) * limit };
};

const findJobOr404 = async (id: string) => {
  const job = mongoose.isValidObjectId(id) ? await Job.findById(id) : null;
  if (!job) {
    throw new customError(`Job with id ${id} not found`, StatusCodes.NOT_FOUND);
  }
  return job;
};

const findApplicationOr404 = async (id: string) => {
  const application = mongoose.isValidObjectId(id)
    ? await JobApplication.findById(id)
    : null;
  if (!application) {
    throw new customError(
      `Application with id ${id} not found`,
      StatusCodes.NOT_FOUND,
    );
  }
  return application;
};

const cvPath = (filename: string) =>
  path.join(CV_DIR, path.basename(filename));

const removeCV = (filename?: string | null) => {
  if (filename) fs.unlink(cvPath(filename), () => {});
};

// salary is only stored for fixed-salary jobs
const buildSalary = (salaryType: string, salary: unknown) =>
  salaryType === "fixed" ? Number(salary) : undefined;

// ─── public ──────────────────────────────────────────────────────────────────

export const getJobs = asyncHandler(async (req: Request, res: Response) => {
  const { limit, page, skip } = getPagination(req, 9);
  const query = { isActive: true };

  const [jobs, total] = await Promise.all([
    Job.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Job.countDocuments(query),
  ]);

  res.status(StatusCodes.OK).json({
    jobs,
    pagination: { total, page, pages: Math.ceil(total / limit) },
  });
});

export const getJob = asyncHandler(async (req: Request, res: Response) => {
  const job = await findJobOr404(req.params.id as string);
  res.status(StatusCodes.OK).json(job);
});

export const applyToJob = asyncHandler(async (req: Request, res: Response) => {
  const job = await findJobOr404(req.params.id as string);

  if (!job.isActive) {
    throw new customError(
      "This job is no longer accepting applications",
      StatusCodes.BAD_REQUEST,
    );
  }

  const { fullName, phone } = req.body;

  await JobApplication.create({
    job: job._id,
    fullName,
    phone,
    cv: req.file?.filename,
    cvOriginalName: req.file?.originalname,
  });

  res
    .status(StatusCodes.CREATED)
    .json({ message: "Application sent successfully" });
});

// ─── admin ───────────────────────────────────────────────────────────────────

export const getJobsAdmin = asyncHandler(
  async (req: Request, res: Response) => {
    const { limit, page, skip } = getPagination(req, 10);

    const [jobs, total] = await Promise.all([
      Job.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Job.countDocuments({}),
    ]);

    const counts: { _id: mongoose.Types.ObjectId; count: number }[] =
      await JobApplication.aggregate([
        { $match: { job: { $in: jobs.map((job) => job._id) } } },
        { $group: { _id: "$job", count: { $sum: 1 } } },
      ]);
    const countByJob = new Map(counts.map((c) => [String(c._id), c.count]));

    res.status(StatusCodes.OK).json({
      jobs: jobs.map((job) => ({
        ...job,
        applicationsCount: countByJob.get(String(job._id)) ?? 0,
      })),
      pagination: { total, page, pages: Math.ceil(total / limit) },
    });
  },
);

export const getTotalJobs = asyncHandler(
  async (req: Request, res: Response) => {
    const total = await Job.countDocuments({});
    res.status(StatusCodes.OK).json({ total });
  },
);

export const createJob = asyncHandler(async (req: Request, res: Response) => {
  const { position, description, salaryType, salary, contactPhone, isActive } =
    req.body;

  const job = await Job.create({
    position,
    description,
    salaryType,
    salary: buildSalary(salaryType, salary),
    contactPhone,
    isActive: isActive ?? true,
  });

  res
    .status(StatusCodes.CREATED)
    .json({ message: "Job created successfully", job });
});

export const updateJob = asyncHandler(async (req: Request, res: Response) => {
  const job = await findJobOr404(req.params.id as string);
  const { position, description, salaryType, salary, contactPhone, isActive } =
    req.body;

  job.position = position;
  job.description = description;
  job.salaryType = salaryType;
  job.salary = buildSalary(salaryType, salary);
  job.contactPhone = contactPhone;
  if (typeof isActive === "boolean") job.isActive = isActive;

  const updatedJob = await job.save();

  res
    .status(StatusCodes.OK)
    .json({ message: "Job updated successfully", job: updatedJob });
});

export const deleteJob = asyncHandler(async (req: Request, res: Response) => {
  const job = await findJobOr404(req.params.id as string);

  const applications = await JobApplication.find({ job: job._id }).select(
    "cv",
  );
  await JobApplication.deleteMany({ job: job._id });
  await job.deleteOne();
  applications.forEach((application) => removeCV(application.cv));

  res.status(StatusCodes.OK).json({ message: "Job deleted successfully" });
});

export const getJobApplications = asyncHandler(
  async (req: Request, res: Response) => {
    const job = await findJobOr404(req.params.id as string);
    const { limit, page, skip } = getPagination(req, 10);

    const [applications, total] = await Promise.all([
      JobApplication.find({ job: job._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      JobApplication.countDocuments({ job: job._id }),
    ]);

    res.status(StatusCodes.OK).json({
      job: { _id: job._id, position: job.position },
      applications,
      pagination: { total, page, pages: Math.ceil(total / limit) },
    });
  },
);

export const downloadApplicationCV = asyncHandler(
  async (req: Request, res: Response) => {
    const application = await findApplicationOr404(
      req.params.applicationId as string,
    );

    if (!application.cv || !fs.existsSync(cvPath(application.cv))) {
      throw new customError("CV not found", StatusCodes.NOT_FOUND);
    }

    res.download(
      cvPath(application.cv),
      application.cvOriginalName || application.cv,
    );
  },
);

export const deleteApplication = asyncHandler(
  async (req: Request, res: Response) => {
    const application = await findApplicationOr404(
      req.params.applicationId as string,
    );

    await application.deleteOne();
    removeCV(application.cv);

    res
      .status(StatusCodes.OK)
      .json({ message: "Application deleted successfully" });
  },
);
