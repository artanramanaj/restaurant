import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { StatusCodes } from "http-status-codes";
import { customError } from "./errorHandler.js";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // ← folder where images will be saved
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName); // ← e.g. 1741234567890-hamburger.jpg
  },
});

const fileFilter = (
  req: any,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback,
) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase(),
  );
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Images only — jpeg, jpg, png, webp"));
  }
};

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // ← 5MB max
  fileFilter,
});

// ─── CVs for job applications ────────────────────────────────────────────────
// CVs contain personal data, so they live OUTSIDE the publicly served
// "uploads/" folder and can only be downloaded through an admin-only route.
export const CV_DIR = path.join(process.cwd(), "private_uploads", "cvs");
fs.mkdirSync(CV_DIR, { recursive: true });

const cvMimeTypes: Record<string, string[]> = {
  ".pdf": ["application/pdf"],
  ".doc": ["application/msword"],
  ".docx": [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
};

const cvStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, CV_DIR);
  },
  filename: (req, file, cb) => {
    // never reuse the uploader's filename on disk
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${ext}`);
  },
});

const cvFileFilter = (
  req: any,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback,
) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (cvMimeTypes[ext]?.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new customError(
        "CV must be a PDF, DOC or DOCX file",
        StatusCodes.BAD_REQUEST,
      ),
    );
  }
};

export const uploadCV = multer({
  storage: cvStorage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 }, // ← 5MB max, one file
  fileFilter: cvFileFilter,
  // keep non-ASCII filenames (e.g. "CV_Ëndrit.pdf") intact for the download name
  defParamCharset: "utf8",
});
