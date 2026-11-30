// Extracts the `message` the backend sends with error responses (RTK Query puts it in error.data)
export const getApiErrorMessage = (error: unknown): string | undefined =>
  (error as { data?: { message?: string } } | undefined)?.data?.message;
