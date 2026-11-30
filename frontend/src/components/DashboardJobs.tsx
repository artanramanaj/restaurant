import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { JobTable, Spinner, CreateBtn, Paggination } from "@/components";
import { useGetJobsAdminQuery } from "@/store/jobsApiSlice";

const LIMIT = 10;

const DashboardJobs = () => {
  const [page, setPage] = useState<number>(1);
  const { data, isLoading } = useGetJobsAdminQuery({ page, limit: LIMIT });
  const navigate = useNavigate();

  if (isLoading) return <Spinner />;

  const jobs = data?.jobs ?? [];
  const pagination = data?.pagination;

  return (
    <div className="container py-8 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3>Jobs</h3>
        <CreateBtn
          type="button"
          text="Create New Job"
          btnAction={() => navigate("/admin/jobs/create")}
        />
      </div>
      <JobTable jobs={jobs} />
      {pagination && pagination.pages > 1 && (
        <Paggination
          page={page}
          pages={pagination.pages}
          productLength={jobs.length}
          newPage={setPage}
          limit={LIMIT}
        />
      )}
    </div>
  );
};

export default DashboardJobs;
