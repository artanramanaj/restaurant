import { z } from "zod";

// "" / NaN (empty number input) → undefined
const toOptionalNumber = (val: unknown) =>
  val === "" || val === null || val === undefined || Number.isNaN(val)
    ? undefined
    : Number(val);

export const jobSchema = z
  .object({
    position: z
      .string()
      .trim()
      .min(2, "Position must be at least 2 characters")
      .max(100, "Position must be less than 100 characters"),
    description: z
      .string()
      .trim()
      .min(10, "Description must be at least 10 characters")
      .max(5000, "Description must be less than 5000 characters"),
    salaryType: z.enum(["fixed", "negotiable"], {
      error: "Choose a salary type",
    }),
    // only checked when salaryType is "fixed" (see refine below)
    salary: z.preprocess(toOptionalNumber, z.number().optional()),
    contactPhone: z
      .string()
      .trim()
      .min(6, "Contact phone is required")
      .max(20, "Contact phone is too long")
      .regex(/^[+\d\s()-]+$/, "Phone number is not valid"),
    isActive: z.boolean(),
  })
  .refine(
    (data) =>
      data.salaryType !== "fixed" ||
      (typeof data.salary === "number" && data.salary > 0),
    {
      message: "Enter a monthly salary greater than 0",
      path: ["salary"],
    },
  );

export type JobFormInput = z.input<typeof jobSchema>;
export type JobForm = z.output<typeof jobSchema>;
