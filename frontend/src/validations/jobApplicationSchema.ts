import { z } from "zod";

export const CV_MAX_SIZE = 5 * 1024 * 1024; // 5MB, same limit as the backend
export const CV_ACCEPT = ".pdf,.doc,.docx";
const CV_EXTENSIONS = /\.(pdf|docx?)$/i;

const hasNoFile = (files?: FileList) => !files || files.length === 0;

// Messages are i18n keys — render them with t(errors.field.message)
export const jobApplicationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "jobs.apply.errors.fullNameMin")
    .max(100, "jobs.apply.errors.fullNameMax"),
  phone: z
    .string()
    .trim()
    .min(6, "jobs.apply.errors.phoneInvalid")
    .max(20, "jobs.apply.errors.phoneInvalid")
    .regex(/^[+\d\s()-]+$/, "jobs.apply.errors.phoneInvalid"),
  cv: z
    .instanceof(FileList)
    .optional()
    .refine(
      (files) => hasNoFile(files) || files![0].size <= CV_MAX_SIZE,
      "jobs.apply.errors.cvSize",
    )
    .refine(
      (files) => hasNoFile(files) || CV_EXTENSIONS.test(files![0].name),
      "jobs.apply.errors.cvType",
    ),
});

export type JobApplicationForm = z.infer<typeof jobApplicationSchema>;
