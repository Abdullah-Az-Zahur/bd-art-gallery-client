const API_URL = (import.meta.env.VITE_API_URL || "https://bd-art-gallery-server-kv2f.vercel.app").replace(/\/$/, "");

export const apiFetch = (path, options = {}) => {
  const token = localStorage.getItem("bd-art-gallery-token");
  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  return fetch(`${API_URL}${path}`, { ...options, headers });
};

export const readApiResponse = async (response) => {
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    const error = new Error(
      response.status === 404
        ? "The API route was not found. Redeploy the server with the latest code and check VITE_API_URL."
        : "The API returned a non-JSON response. Check VITE_API_URL and the server deployment.",
    );
    error.status = response.status;
    throw error;
  }
  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.message || "The request could not be completed.");
    error.status = response.status;
    throw error;
  }
  return payload;
};
