import { z } from "zod";

const optionalNumber = (schema: z.ZodNumber) =>
  z.preprocess(
    (val) =>
      val === "" || val === null || val === undefined ? undefined : Number(val),
    schema.optional(),
  );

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
      error: "Salary type must be fixed or negotiable",
    }),
    salary: optionalNumber(z.number().min(0, "Salary cannot be negative")),
    contactPhone: z
      .string()
      .trim()
      .min(6, "Contact phone is required")
      .max(20, "Contact phone is too long"),
    isActive: z.boolean().optional(),
  })
  .refine(
    (data) =>
      data.salaryType !== "fixed" ||
      (typeof data.salary === "number" && data.salary > 0),
    {
      message: "Salary amount is required for a fixed salary",
      path: ["salary"],
    },
  );

export const jobApplicationSchema = z.object({
  fullName: z
    .string({ error: "Full name is required" })
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must be less than 100 characters"),
  phone: z
    .string({ error: "Phone is required" })
    .trim()
    .min(6, "Phone number is too short")
    .max(20, "Phone is too long")
    .regex(/^[+\d\s()-]+$/, "Phone number is not valid"),
});
