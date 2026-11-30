import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { TableData, DeleteModal } from "@/components";
import { useDeleteJobMutation, type AdminJob } from "@/store/jobsApiSlice";
import { getApiErrorMessage } from "@/utils/apiError";

type Props = {
  jobs: AdminJob[];
};

const head = [
  "Position",
  "Salary",
  "Status",
  "Applications",
  "Created",
  "Actions",
];

const formatAdminSalary = (job: Pick<AdminJob, "salaryType" | "salary">) =>
  job.salaryType === "fixed" && typeof job.salary === "number"
    ? `${job.salary}€ / month`
    : "By agreement";

const JobTable = ({ jobs }: Props) => {
  const [show, setShow] = useState<boolean>(false);
  const [jobId, setJobId] = useState<string>("");
  const [deleteJob, { isLoading }] = useDeleteJobMutation();

  const toggleModal = (id: string) => {
    setJobId(id);
    setShow(true);
  };

  const removeJob = async () => {
    try {
      const res = await deleteJob(jobId).unwrap();
      toast.success(res.message);
      setShow(false);
    } catch (error) {
      toast.error(getApiErrorMessage(error) || "Something went wrong !");
    }
  };

  return (
    <div className="overflow-x-auto rounded-2xl">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="bg-primary text-white uppercase text-sm tracking-wider">
            {head.map((h) => (
              <th key={h} className="px-5 py-4 font-semibold whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {jobs.map((job, index) => (
            <tr
              key={job._id}
              className={`border-b border-[#EB2327]/30 transition-colors duration-150 ${
                index % 2 === 0 ? "bg-lightblack" : "bg-lightblack/90"
              }`}
            >
              <TableData data={job.position} />
              <td className="px-5 py-3 text-white font-medium whitespace-nowrap">
                {formatAdminSalary(job)}
              </td>
              <td className="px-5 py-3">
                <div
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    job.isActive
                      ? "bg-green-500/10 text-green-400"
                      : "bg-white/5 text-gray-400"
                  }`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      job.isActive ? "bg-green-400" : "bg-gray-500"
                    }`}
                  />
                  {job.isActive ? "Open" : "Closed"}
                </div>
              </td>
              <td className="px-5 py-3">
                <Link
                  to={`/admin/jobs/${job._id}/applications`}
                  className="text-primary font-semibold hover:underline"
                >
                  {job.applicationsCount}
                </Link>
              </td>
              <TableData data={new Date(job.createdAt).toLocaleDateString()} />

              <td className="px-5 py-3">
                <div className="flex items-center gap-2">
                  <Link to={`/admin/jobs/${job._id}/applications`}>
                    <button className="text-sm bg-white/5 hover:bg-white/10 text-white px-3 py-2 rounded-lg font-medium whitespace-nowrap">
                      Applicants
                    </button>
                  </Link>
                  <Link to={`/admin/jobs/edit/${job._id}`}>
                    <button className="text-sm bg-white/5 hover:bg-white/10 text-white px-3 py-2 rounded-lg font-medium">
                      Edit
                    </button>
                  </Link>
                  <button
                    className="text-sm bg-primary text-gray-300 hover:text-white px-3 py-2 rounded-lg transition-all duration-200 font-medium"
                    onClick={() => toggleModal(job._id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {jobs.length === 0 && (
        <div className="text-center py-12 text-primary bg-lightblack">
          No jobs found
        </div>
      )}

      <DeleteModal
        id={jobId}
        title="Delete Job"
        description="This also deletes every application and CV for this job. This action cannot be undone."
        show={show}
        isDeleting={isLoading}
        onClose={() => setShow(false)}
        onDelete={removeJob}
      />
    </div>
  );
};

export default JobTable;
