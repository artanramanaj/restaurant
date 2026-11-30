import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCalendar,
  FiLock,
  FiPhone,
} from "react-icons/fi";
import { useGetJobQuery } from "@/store/jobsApiSlice";
import { Spinner, JobSalaryBadge, ApplyForm } from "@/components";

const BackLink = () => {
  const { t } = useTranslation();
  return (
    <Link
      to="/jobs"
      className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary transition-colors mb-6"
    >
      <FiArrowLeft /> {t("jobs.backToJobs")}
    </Link>
  );
};

const JobDetails = () => {
  const { id = "" } = useParams();
  const { t, i18n } = useTranslation();
  const { data: job, isLoading, isError } = useGetJobQuery(id, {
    skip: !id,
    refetchOnMountOrArgChange: true,
  });

  if (isLoading) {
    return (
      <section className="min-h-screen bg-light-red py-12 px-4">
        <Spinner />
      </section>
    );
  }

  if (isError || !job) {
    return (
      <section className="min-h-screen bg-light-red py-12 px-4">
        <div className="max-w-xl mx-auto">
          <BackLink />
          <div className="bg-white rounded-2xl p-10 text-center shadow-sm border border-gray-100">
            <div className="text-4xl mb-3">🔍</div>
            <div className="text-gray-500">{t("jobs.notFound")}</div>
          </div>
        </div>
      </section>
    );
  }

  const date = new Date(job.createdAt).toLocaleDateString(
    i18n.language.startsWith("sq") ? "sq-AL" : "en-GB",
    { day: "numeric", month: "long", year: "numeric" },
  );

  return (
    <section className="min-h-screen bg-light-red py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <BackLink />

        <div className="grid gap-6 lg:grid-cols-[1fr_400px] items-start">
          {/* Job info */}
          <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <header className="p-6 md:p-8 border-b border-gray-100">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-14 h-14 rounded-2xl bg-light-red text-primary flex items-center justify-center">
                  <FiBriefcase size={26} />
                </div>
                <div className="min-w-0">
                  <h1 className="!text-2xl md:!text-3xl text-gray-900 tracking-tight break-words">
                    {job.position}
                  </h1>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <JobSalaryBadge
                      salaryType={job.salaryType}
                      salary={job.salary}
                    />
                    <time
                      dateTime={job.createdAt}
                      className="flex items-center gap-1.5 text-xs text-gray-400"
                    >
                      <FiCalendar size={12} /> {t("jobs.postedOn")} {date}
                    </time>
                  </div>
                </div>
              </div>
            </header>

            <div className="p-6 md:p-8">
              <div className="text-[11px] font-bold tracking-widest uppercase text-gray-400 mb-3">
                {t("jobs.description")}
              </div>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line break-words">
                {job.description}
              </p>
            </div>

            <footer className="mx-6 md:mx-8 mb-6 md:mb-8 rounded-2xl bg-light-red/60 border border-primary/10 p-5 flex items-center gap-4">
              <div className="shrink-0 w-11 h-11 rounded-full bg-white text-primary flex items-center justify-center shadow-sm">
                <FiPhone size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-gray-900">
                  {t("jobs.contact.title")}
                </div>
                <div className="text-sm text-gray-500">
                  {t("jobs.contact.text")}{" "}
                  <a
                    href={`tel:${job.contactPhone.replace(/[^\d+]/g, "")}`}
                    className="font-bold text-primary hover:underline whitespace-nowrap"
                  >
                    {job.contactPhone}
                  </a>
                </div>
              </div>
            </footer>
          </article>

          {/* Apply */}
          <aside className="lg:sticky lg:top-6">
            {job.isActive ? (
              <ApplyForm jobId={job._id} />
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
                <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center">
                  <FiLock size={24} />
                </div>
                <div className="text-gray-500">{t("jobs.closed")}</div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default JobDetails;
