import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiArrowRight, FiBriefcase, FiCalendar } from "react-icons/fi";
import { JobSalaryBadge } from "@/components";
import type { Job } from "@/store/jobsApiSlice";

type Props = { job: Job };

const JobCard = ({ job }: Props) => {
  const { t, i18n } = useTranslation();
  const date = new Date(job.createdAt).toLocaleDateString(
    i18n.language.startsWith("sq") ? "sq-AL" : "en-GB",
    { day: "numeric", month: "short", year: "numeric" },
  );

  return (
    <Link to={`/job/${job._id}`} className="group flex">
      <article className="flex flex-col w-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-0.5 group-hover:border-primary/30">
        <div className="flex flex-col gap-4 p-6 flex-1">
          <div className="flex items-start gap-3">
            <div className="shrink-0 w-11 h-11 rounded-xl bg-light-red text-primary flex items-center justify-center">
              <FiBriefcase size={20} />
            </div>
            <div className="min-w-0">
              <h2 className="!text-lg leading-snug text-gray-900 break-words transition-colors group-hover:text-primary">
                {job.position}
              </h2>
              <time
                dateTime={job.createdAt}
                className="flex items-center gap-1 text-xs text-gray-400 mt-1"
              >
                <FiCalendar size={12} /> {t("jobs.postedOn")} {date}
              </time>
            </div>
          </div>

          <div>
            <JobSalaryBadge salaryType={job.salaryType} salary={job.salary} />
          </div>

          <p className="!text-sm text-gray-500 leading-relaxed line-clamp-3 whitespace-pre-line break-words">
            {job.description}
          </p>
        </div>

        <div className="flex items-center justify-between px-6 py-4 bg-light-red/60 border-t border-gray-100">
          <div className="text-xs font-bold tracking-widest uppercase text-primary">
            {t("jobs.viewAndApply")}
          </div>
          <FiArrowRight className="text-primary transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </article>
    </Link>
  );
};

export default JobCard;
