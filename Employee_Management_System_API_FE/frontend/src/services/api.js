const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/$/, "");

async function request(path, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const error = new Error(data?.detail || data?.message || "Request failed");
      error.response = { data, status: response.status };
      throw error;
    }

    return { data, status: response.status };
  } catch (error) {
    if (error.response) throw error;

    const networkError = new Error("Cannot reach the server. Make sure the API is running.");
    networkError.cause = error;
    throw networkError;
  }
}

const api = {
  get: (path, options) => request(path, options),
  post: (path, data, options) => request(path, {
    method: "POST",
    body: JSON.stringify(data),
    ...options,
  }),
  put: (path, data, options) => request(path, {
    method: "PUT",
    body: JSON.stringify(data),
    ...options,
  }),
  delete: (path, options) => request(path, { method: "DELETE", ...options }),
};

export default api;
