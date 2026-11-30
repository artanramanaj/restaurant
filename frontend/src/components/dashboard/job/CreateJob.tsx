import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { JobForm } from "@/components";
import { useCreateJobMutation, type JobPayload } from "@/store/jobsApiSlice";
import { getApiErrorMessage } from "@/utils/apiError";

const CreateJob = () => {
  const [createJob, { isLoading }] = useCreateJobMutation();
  const navigate = useNavigate();

  const onSubmit = async (job: JobPayload) => {
    try {
      const res = await createJob(job).unwrap();
      toast.success(res.message);
      navigate("/admin/jobs");
    } catch (error) {
      toast.error(getApiErrorMessage(error) || "Something went wrong !");
    }
  };

  return (
    <JobForm
      title="New Job"
      submitText="Create Job"
      isLoading={isLoading}
      onSubmit={onSubmit}
    />
  );
};

export default CreateJob;
