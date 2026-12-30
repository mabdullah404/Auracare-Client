import { getApiUrl } from "@/lib/utils/apiUrl";
import { authClient } from "@/lib/auth-client";

async function getSessionToken() {
  if (typeof window === "undefined") return null;
  try {
    const res = await authClient.getSession();
    return res?.data?.session?.token || null;
  } catch {
    return null;
  }
}

export async function apiRequest(endpoint, options = {}) {
  const baseUrl = getApiUrl();
  const url = `${baseUrl}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  const headers = {
    ...(options.headers || {}),
  };

  const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData;
  if (!isFormData && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  if (options.auth !== false) {
    const token = options.token || (await getSessionToken());
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
    body: isFormData
      ? options.body
      : options.body && typeof options.body !== "string"
      ? JSON.stringify(options.body)
      : options.body,
  });

  const data = await response.json().catch(() => ({
    success: false,
    message: `Request failed with status ${response.status}`,
  }));

  if (!response.ok || data.success === false) {
    const error = new Error(data.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export async function uploadImageFile(file) {
  const formData = new FormData();
  formData.append("image", file);
  const res = await apiRequest("/api/upload/image", {
    method: "POST",
    body: formData,
    auth: false,
  });
  return res.data?.url;
}
