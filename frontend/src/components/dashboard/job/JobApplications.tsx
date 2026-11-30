import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { FiArrowLeft, FiDownload } from "react-icons/fi";
import { TableData, DeleteModal, Spinner, Paggination } from "@/components";
import {
  jobCvUrl,
  useDeleteJobApplicationMutation,
  useGetJobApplicationsQuery,
} from "@/store/jobsApiSlice";
import { getApiErrorMessage } from "@/utils/apiError";

const LIMIT = 10;
const head = ["Full Name", "Phone", "CV", "Applied On", "Actions"];

const JobApplications = () => {
  const { id = "" } = useParams();
  const [page, setPage] = useState<number>(1);
  const { data, isLoading, isError } = useGetJobApplicationsQuery(
    { id, page, limit: LIMIT },
    { skip: !id, refetchOnMountOrArgChange: true },
  );
  const [deleteApplication, { isLoading: isDeleting }] =
    useDeleteJobApplicationMutation();
  const [show, setShow] = useState<boolean>(false);
  const [applicationId, setApplicationId] = useState<string>("");

  const toggleModal = (applicationId: string) => {
    setApplicationId(applicationId);
    setShow(true);
  };

  const removeApplication = async () => {
    try {
      const res = await deleteApplication(applicationId).unwrap();
      toast.success(res.message);
      setShow(false);
    } catch (error) {
      toast.error(getApiErrorMessage(error) || "Something went wrong !");
    }
  };

  if (isLoading) return <Spinner />;

  if (isError || !data) {
    return (
      <div className="container py-12 text-center text-primary">
        Job not found
      </div>
    );
  }

  const { job, applications, pagination } = data;

  return (
    <div className="container py-8 flex flex-col gap-4">
      <Link
        to="/admin/jobs"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary w-fit"
      >
        <FiArrowLeft /> Back to jobs
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3>Applicants</h3>
          <div className="text-gray-500 text-sm">
            {job.position} · {pagination.total}{" "}
            {pagination.total === 1 ? "application" : "applications"}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-primary text-white uppercase text-sm tracking-wider">
              {head.map((h) => (
                <th
                  key={h}
                  className="px-5 py-4 font-semibold whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {applications.map((application, index) => (
              <tr
                key={application._id}
                className={`border-b border-[#EB2327]/30 transition-colors duration-150 ${
                  index % 2 === 0 ? "bg-lightblack" : "bg-lightblack/90"
                }`}
              >
                <TableData data={application.fullName} />
                <td className="px-5 py-3 font-medium whitespace-nowrap">
                  <a
                    href={`tel:${application.phone.replace(/[^\d+]/g, "")}`}
                    className="text-white hover:text-primary"
                  >
                    {application.phone}
                  </a>
                </td>
                <td className="px-5 py-3">
                  {application.cv ? (
                    <a
                      href={jobCvUrl(application._id)}
                      title={application.cvOriginalName}
                      className="inline-flex items-center gap-1.5 text-sm bg-white/5 hover:bg-white/10 text-white px-3 py-2 rounded-lg font-medium whitespace-nowrap"
                    >
                      <FiDownload /> Download
                    </a>
                  ) : (
                    <div className="text-gray-500">—</div>
                  )}
                </td>
                <TableData
                  data={new Date(application.createdAt).toLocaleString()}
                />
                <td className="px-5 py-3">
                  <button
                    className="text-sm bg-primary text-gray-300 hover:text-white px-3 py-2 rounded-lg transition-all duration-200 font-medium"
                    onClick={() => toggleModal(application._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {applications.length === 0 && (
          <div className="text-center py-12 text-primary bg-lightblack">
            No applications yet
          </div>
        )}
      </div>

      {pagination.pages > 1 && (
        <Paggination
          page={page}
          pages={pagination.pages}
          productLength={applications.length}
          newPage={setPage}
          limit={LIMIT}
        />
      )}

      <DeleteModal
        id={applicationId}
        title="Delete Application"
        description="The application and its CV will be permanently deleted."
        show={show}
        isDeleting={isDeleting}
        onClose={() => setShow(false)}
        onDelete={removeApplication}
      />
    </div>
  );
};

export default JobApplications;
