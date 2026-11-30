import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  jobSchema,
  type JobForm as JobFormValues,
  type JobFormInput,
} from "@/validations/jobSchema";
import type { JobPayload } from "@/store/jobsApiSlice";

type Props = {
  title: string;
  submitText: string;
  isLoading?: boolean;
  defaultValues?: JobFormInput;
  onSubmit: (job: JobPayload) => void | Promise<void>;
};

const emptyJob: JobFormInput = {
  position: "",
  description: "",
  salaryType: "negotiable",
  salary: "",
  contactPhone: "",
  isActive: true,
};

const salaryOptions = [
  { value: "fixed", label: "Fixed" },
  { value: "negotiable", label: "By agreement" },
] as const;

const labelClass = "text-xs font-semibold text-gray-400 uppercase tracking-wide";
const fieldClass = (hasError: boolean) =>
  `flex items-center bg-lightblack border rounded-xl px-4 gap-3 focus-within:shadow-[0_0_0_3px_#EB232720] transition-all ${
    hasError
      ? "border-red-500"
      : "border-white/10 focus-within:border-[#EB2327]"
  }`;
const inputClass =
  "flex-1 min-w-0 bg-transparent py-3 text-sm text-white placeholder-gray-600 outline-none";

const ErrorText = ({ message }: { message?: string }) =>
  message ? <div className="text-red-500 text-xs">{message}</div> : null;

const JobForm = ({
  title,
  submitText,
  isLoading = false,
  defaultValues,
  onSubmit,
}: Props) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<JobFormInput, unknown, JobFormValues>({
    resolver: zodResolver(jobSchema),
    defaultValues: defaultValues ?? emptyJob,
  });

  const salaryType = useWatch({ control, name: "salaryType" });

  const submit = (data: JobFormValues) =>
    onSubmit({
      ...data,
      salary: data.salaryType === "fixed" ? data.salary : undefined,
    });

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center p-8 font-sans">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 bg-primary opacity-10 blur-[120px] rounded-full pointer-events-none" />
      <div className="w-full max-w-2xl bg-lightblack rounded-2xl border border-white/10 shadow-2xl p-8 relative z-10">
        <h2 className="text-white !text-2xl font-bold mb-6">{title}</h2>
        <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-5">
          {/* Position */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="job-position" className={labelClass}>
              Job Position
            </label>
            <div className={fieldClass(!!errors.position)}>
              <input
                id="job-position"
                type="text"
                placeholder="e.g. Pizza Chef"
                className={inputClass}
                {...register("position")}
              />
            </div>
            <ErrorText message={errors.position?.message} />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="job-description" className={labelClass}>
              Description
            </label>
            <div className={fieldClass(!!errors.description)}>
              <textarea
                id="job-description"
                rows={8}
                placeholder="Responsibilities, requirements, working hours..."
                className={`${inputClass} resize-y`}
                {...register("description")}
              />
            </div>
            <ErrorText message={errors.description?.message} />
          </div>

          {/* Salary */}
          <div className="flex flex-col gap-1.5">
            <div className={labelClass}>Salary</div>
            <div className="grid grid-cols-2 gap-2">
              {salaryOptions.map((option) => (
                <label key={option.value} className="cursor-pointer">
                  <input
                    type="radio"
                    value={option.value}
                    className="peer sr-only"
                    {...register("salaryType")}
                  />
                  <div className="rounded-xl border border-white/10 bg-lightblack px-4 py-3 text-sm text-center text-gray-400 transition-all peer-checked:border-primary peer-checked:bg-primary/15 peer-checked:text-white peer-focus-visible:shadow-[0_0_0_3px_#EB232740]">
                    {option.label}
                  </div>
                </label>
              ))}
            </div>
            <ErrorText message={errors.salaryType?.message} />
          </div>

          {salaryType === "fixed" && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="job-salary" className={labelClass}>
                Monthly Salary
              </label>
              <div className={fieldClass(!!errors.salary)}>
                <div className="text-gray-500 text-sm">€</div>
                <input
                  id="job-salary"
                  type="number"
                  min={0}
                  step={1}
                  placeholder="e.g. 600"
                  className={inputClass}
                  {...register("salary")}
                />
                <div className="text-gray-500 text-sm whitespace-nowrap">
                  / month
                </div>
              </div>
              <ErrorText message={errors.salary?.message} />
            </div>
          )}

          {/* Contact phone */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="job-contactPhone" className={labelClass}>
              Contact Phone (for more information)
            </label>
            <div className={fieldClass(!!errors.contactPhone)}>
              <input
                id="job-contactPhone"
                type="tel"
                placeholder="e.g. +383 44 000 000"
                className={inputClass}
                {...register("contactPhone")}
              />
            </div>
            <ErrorText message={errors.contactPhone?.message} />
          </div>

          {/* Active */}
          <label className="flex items-center gap-3 cursor-pointer select-none rounded-xl border border-white/10 bg-lightblack px-4 py-3">
            <input
              type="checkbox"
              className="w-4 h-4 accent-[#EB2327]"
              {...register("isActive")}
            />
            <div>
              <div className="text-sm text-white">Active</div>
              <div className="text-xs text-gray-500">
                Shown on the jobs page and accepting applications
              </div>
            </div>
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:opacity-90 active:scale-[0.98] disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl text-sm transition-all duration-200 mt-1 tracking-wide"
          >
            {isLoading ? "Saving..." : submitText}
          </button>
        </form>
      </div>
    </div>
  );
};

export default JobForm;
