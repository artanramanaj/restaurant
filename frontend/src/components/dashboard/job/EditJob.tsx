import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { JobForm, Spinner } from "@/components";
import {
  useGetJobQuery,
  useUpdateJobMutation,
  type JobPayload,
} from "@/store/jobsApiSlice";
import { getApiErrorMessage } from "@/utils/apiError";

const EditJob = () => {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { data: job, isLoading } = useGetJobQuery(id, {
    skip: !id,
    refetchOnMountOrArgChange: true,
  });
  const [updateJob, { isLoading: updateLoading }] = useUpdateJobMutation();

  const onSubmit = async (values: JobPayload) => {
    try {
      const res = await updateJob({ id, job: values }).unwrap();
      toast.success(res.message);
      navigate("/admin/jobs");
    } catch (error) {
      toast.error(getApiErrorMessage(error) || "Something went wrong !");
    }
  };

  if (isLoading) return <Spinner />;
  if (!job) {
    return (
      <div className="container py-12 text-center text-primary">
        Job not found
      </div>
    );
  }

  // JobForm only mounts once the job is loaded, so these become its initial values
  return (
    <JobForm
      title="Update Job"
      submitText="Update Job"
      isLoading={updateLoading}
      defaultValues={{
        position: job.position,
        description: job.description,
        salaryType: job.salaryType,
        salary: job.salary ?? "",
        contactPhone: job.contactPhone,
        isActive: job.isActive,
      }}
      onSubmit={onSubmit}
    />
  );
};

export default EditJob;
