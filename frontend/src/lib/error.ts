export function parseError(err: any): string {
  const backendError = err?.response?.data?.detail;

  if (Array.isArray(backendError)) {
    return backendError[0].msg;
  }

  if (typeof backendError === "string") {
    return backendError;
  }

  return "Something went wrong";
}
