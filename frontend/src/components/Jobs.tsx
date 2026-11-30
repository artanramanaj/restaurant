import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiBriefcase } from "react-icons/fi";
import { useGetJobsQuery } from "@/store/jobsApiSlice";
import { Spinner, Paggination, JobCard } from "@/components";

const LIMIT = 9;

const Jobs = () => {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching, isError } = useGetJobsQuery(
    { page, limit: LIMIT },
    { refetchOnMountOrArgChange: true },
  );

  const jobs = data?.jobs ?? [];
  const pagination = data?.pagination;

  return (
    <section className="min-h-screen bg-light-red py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-primary/20 px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-primary mb-4">
            <FiBriefcase /> {t("nav.jobs")}
          </div>
          <h1 className="text-gray-900 tracking-tight">{t("jobs.title")}</h1>
          <div className="text-gray-500 mt-3">{t("jobs.subtitle")}</div>
        </header>

        {isLoading || isFetching ? (
          <Spinner />
        ) : isError ? (
          <div className="text-center text-sm text-red-500">
            {t("jobs.loadError")}
          </div>
        ) : jobs.length === 0 ? (
          <div className="max-w-xl mx-auto bg-white rounded-2xl p-10 text-center shadow-sm border border-gray-100">
            <div className="text-4xl mb-3">👩‍🍳</div>
            <div className="text-gray-500">{t("jobs.empty")}</div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}

        {pagination && pagination.pages > 1 && (
          <div className="mt-10 flex justify-center overflow-x-auto">
            <Paggination
              page={page}
              limit={LIMIT}
              pages={pagination.pages}
              newPage={setPage}
              productLength={jobs.length}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Jobs;
