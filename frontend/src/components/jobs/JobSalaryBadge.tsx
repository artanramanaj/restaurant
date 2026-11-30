import { useTranslation } from "react-i18next";
import type { SalaryType } from "@/store/jobsApiSlice";

type Props = {
  salaryType: SalaryType;
  salary?: number;
};

const JobSalaryBadge = ({ salaryType, salary }: Props) => {
  const { t, i18n } = useTranslation();
  const isFixed = salaryType === "fixed" && typeof salary === "number";
  const locale = i18n.language.startsWith("sq") ? "sq-AL" : "en-GB";

  return (
    <div
      className={`inline-flex items-center gap-1.5 border rounded-full px-3 py-1 text-xs font-bold ${
        isFixed
          ? "bg-green-50 text-green-700 border-green-200"
          : "bg-amber-50 text-amber-700 border-amber-200"
      }`}
    >
      💶{" "}
      {isFixed
        ? t("jobs.salary.perMonth", { amount: salary.toLocaleString(locale) })
        : t("jobs.salary.negotiable")}
    </div>
  );
};

export default JobSalaryBadge;
