import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000/api/v1",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    "X-App-Source": "blog",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Forward `ti` query param from the current page URL to every API call
    if (typeof window !== "undefined") {
      const ti = new URLSearchParams(window.location.search).get("ti");
      if (ti) {
        config.params = { ...config.params, ti };
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default apiClient;
