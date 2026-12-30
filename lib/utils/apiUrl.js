/**
 * Resolves the Express Backend API URL safely for both local dev and production.
 */
export const getApiUrl = () => {
  const envUrl = (
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.NEXT_PUBLIC_SERVER_URL ||
    ""
  )
    .trim()
    .replace(/\/+$/, "");

  if (envUrl) return envUrl;
  return "http://localhost:5000";
};
