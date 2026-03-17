import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
});

// Token is injected at call time from the Redux store via setApiToken()
let _token = null;

export function setApiToken(token) {
  _token = token;
}

api.interceptors.request.use(
  (config) => {
    if (_token) {
      config.headers.Authorization = `Bearer ${_token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof window !== "undefined" && error.response?.status === 401) {
      _token = null;
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default api;
