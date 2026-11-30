import { apiSlice } from "./apiSlice";

export type SalaryType = "fixed" | "negotiable";

export type Job = {
  _id: string;
  position: string;
  description: string;
  salaryType: SalaryType;
  salary?: number;
  contactPhone: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AdminJob = Job & { applicationsCount: number };

export type JobApplication = {
  _id: string;
  job: string;
  fullName: string;
  phone: string;
  cv?: string;
  cvOriginalName?: string;
  createdAt: string;
};

export type JobPayload = {
  position: string;
  description: string;
  salaryType: SalaryType;
  salary?: number;
  contactPhone: string;
  isActive: boolean;
};

type Pagination = { total: number; page: number; pages: number };

export type JobsResponse<T = Job> = { jobs: T[]; pagination: Pagination };

export type JobApplicationsResponse = {
  job: { _id: string; position: string };
  applications: JobApplication[];
  pagination: Pagination;
};

type MessageResponse = { message: string };
type PageArgs = { page?: number; limit?: number };

const jobsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // ─── public ───
    getJobs: builder.query<JobsResponse, PageArgs>({
      query: ({ page = 1, limit = 9 }) => `/jobs?page=${page}&limit=${limit}`,
      providesTags: ["Job"],
    }),
    getJob: builder.query<Job, string>({
      query: (id) => `/jobs/${id}`,
      providesTags: ["Job"],
    }),
    applyToJob: builder.mutation<MessageResponse, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/jobs/${id}/apply`,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["JobApplication"],
    }),

    // ─── admin ───
    getJobsAdmin: builder.query<JobsResponse<AdminJob>, PageArgs>({
      query: ({ page = 1, limit = 10 }) =>
        `/jobs/admin?page=${page}&limit=${limit}`,
      providesTags: ["Job", "JobApplication"],
    }),
    getTotalJobs: builder.query<{ total: number }, void>({
      query: () => `/jobs/total`,
      providesTags: ["Job"],
    }),
    createJob: builder.mutation<MessageResponse & { job: Job }, JobPayload>({
      query: (job) => ({ url: "/jobs", method: "POST", body: job }),
      invalidatesTags: ["Job"],
    }),
    updateJob: builder.mutation<
      MessageResponse & { job: Job },
      { id: string; job: JobPayload }
    >({
      query: ({ id, job }) => ({ url: `/jobs/${id}`, method: "PUT", body: job }),
      invalidatesTags: ["Job"],
    }),
    deleteJob: builder.mutation<MessageResponse, string>({
      query: (id) => ({ url: `/jobs/${id}`, method: "DELETE" }),
      invalidatesTags: ["Job", "JobApplication"],
    }),
    getJobApplications: builder.query<
      JobApplicationsResponse,
      { id: string } & PageArgs
    >({
      query: ({ id, page = 1, limit = 10 }) =>
        `/jobs/${id}/applications?page=${page}&limit=${limit}`,
      providesTags: ["JobApplication"],
    }),
    deleteJobApplication: builder.mutation<MessageResponse, string>({
      query: (applicationId) => ({
        url: `/jobs/applications/${applicationId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["JobApplication"],
    }),
  }),
});

// CVs are private: this admin-only endpoint streams the file using the auth cookie
export const jobCvUrl = (applicationId: string) =>
  `/api/jobs/applications/${applicationId}/cv`;

export const {
  useGetJobsQuery,
  useGetJobQuery,
  useApplyToJobMutation,
  useGetJobsAdminQuery,
  useGetTotalJobsQuery,
  useCreateJobMutation,
  useUpdateJobMutation,
  useDeleteJobMutation,
  useGetJobApplicationsQuery,
  useDeleteJobApplicationMutation,
} = jobsApiSlice;
