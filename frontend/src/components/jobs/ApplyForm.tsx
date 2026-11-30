import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { FiCheckCircle, FiFileText, FiUploadCloud, FiX } from "react-icons/fi";
import { useApplyToJobMutation } from "@/store/jobsApiSlice";
import { getApiErrorMessage } from "@/utils/apiError";
import {
  jobApplicationSchema,
  CV_ACCEPT,
  type JobApplicationForm,
} from "@/validations/jobApplicationSchema";

const labelClass =
  "text-[11px] font-bold tracking-widest uppercase text-gray-400";
const inputClass = (hasError: boolean) =>
  `w-full border rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 outline-none transition-colors focus:border-primary ${
    hasError ? "border-red-400" : "border-gray-200"
  }`;

const formatFileSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

type Props = { jobId: string };

const ApplyForm = ({ jobId }: Props) => {
  const { t } = useTranslation();
  const [applyToJob, { isLoading }] = useApplyToJobMutation();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<JobApplicationForm>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: { fullName: "", phone: "" },
  });

  const cvFile = useWatch({ control, name: "cv" })?.[0];

  const onSubmit = async (data: JobApplicationForm) => {
    const formData = new FormData();
    formData.append("fullName", data.fullName);
    formData.append("phone", data.phone);
    if (data.cv?.[0]) formData.append("cv", data.cv[0]);

    try {
      await applyToJob({ id: jobId, formData }).unwrap();
      toast.success(t("jobs.apply.success"));
      reset();
      setSubmitted(true);
    } catch (error) {
      // 429 = rate limit hit (max 5 applications per day)
      const isRateLimited =
        (error as { status?: number } | undefined)?.status === 429;
      toast.error(
        isRateLimited
          ? t("jobs.apply.tooMany")
          : getApiErrorMessage(error) || t("jobs.apply.error"),
      );
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
          <FiCheckCircle size={30} />
        </div>
        <h2 className="!text-xl text-gray-900">
          {t("jobs.apply.successTitle")}
        </h2>
        <div className="text-sm text-gray-500 mt-2">
          {t("jobs.apply.successText")}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col gap-5"
    >
      <div>
        <h2 className="!text-xl text-gray-900">{t("jobs.apply.title")}</h2>
        <div className="text-sm text-gray-400 mt-1">
          {t("jobs.apply.subtitle")}
        </div>
      </div>

      {/* Full name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="apply-fullName" className={labelClass}>
          {t("jobs.apply.fullName")}
        </label>
        <input
          id="apply-fullName"
          type="text"
          autoComplete="name"
          placeholder={t("jobs.apply.fullNamePlaceholder")}
          className={inputClass(!!errors.fullName)}
          {...register("fullName")}
        />
        {errors.fullName?.message && (
          <div className="text-red-500 text-xs">
            {t(errors.fullName.message)}
          </div>
        )}
      </div>

      {/* Phone */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="apply-phone" className={labelClass}>
          {t("jobs.apply.phone")}
        </label>
        <input
          id="apply-phone"
          type="tel"
          autoComplete="tel"
          placeholder={t("jobs.apply.phonePlaceholder")}
          className={inputClass(!!errors.phone)}
          {...register("phone")}
        />
        {errors.phone?.message && (
          <div className="text-red-500 text-xs">{t(errors.phone.message)}</div>
        )}
      </div>

      {/* CV (optional) */}
      <div className="flex flex-col gap-1.5">
        <div className={labelClass}>
          {t("jobs.apply.cv")}{" "}
          <em className="not-italic normal-case tracking-normal font-medium">
            ({t("jobs.apply.optional")})
          </em>
        </div>
        <div className="flex items-stretch gap-2">
          <input
            id="apply-cv"
            type="file"
            accept={CV_ACCEPT}
            className="peer sr-only"
            {...register("cv")}
          />
          <label
            htmlFor="apply-cv"
            className={`flex-1 min-w-0 flex items-center gap-3 border-2 border-dashed rounded-xl px-4 py-3.5 cursor-pointer transition-colors peer-focus-visible:border-primary ${
              errors.cv
                ? "border-red-400 bg-red-50/40"
                : cvFile
                  ? "border-primary/40 bg-light-red/40"
                  : "border-gray-200 hover:border-primary hover:bg-light-red/40"
            }`}
          >
            <div className="shrink-0 w-10 h-10 rounded-xl bg-light-red text-primary flex items-center justify-center">
              {cvFile ? <FiFileText size={18} /> : <FiUploadCloud size={18} />}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-gray-700 truncate">
                {cvFile ? cvFile.name : t("jobs.apply.chooseFile")}
              </div>
              <div className="text-xs text-gray-400">
                {cvFile ? formatFileSize(cvFile.size) : t("jobs.apply.cvHint")}
              </div>
            </div>
          </label>
          {cvFile && (
            <button
              type="button"
              onClick={() =>
                setValue("cv", undefined, { shouldValidate: true })
              }
              title={t("jobs.apply.removeFile")}
              aria-label={t("jobs.apply.removeFile")}
              className="shrink-0 px-3 rounded-xl border border-gray-200 text-gray-400 hover:text-primary hover:border-primary transition-colors"
            >
              <FiX size={18} />
            </button>
          )}
        </div>
        {errors.cv?.message && (
          <div className="text-red-500 text-xs">{t(errors.cv.message)}</div>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary hover:opacity-90 active:scale-[0.98] disabled:opacity-50 text-white font-bold py-4 rounded-xl text-sm tracking-widest uppercase transition-all"
      >
        {isLoading ? t("jobs.apply.submitting") : t("jobs.apply.submit")}
      </button>
    </form>
  );
};

export default ApplyForm;
