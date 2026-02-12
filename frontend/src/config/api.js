import { getNewTokens } from "@/services/token";
import { getCookie, setCookie } from "@/utils/cookie";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(
  (req) => {
    const token = getCookie("accessToken");

    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }

    return req;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (res) => {
    return res;
  },
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest.retry = true;
      const res = await getNewTokens();
      if (!res?.response) return Promise.reject(error);
      const { response } = res;

      setCookie(response.data);
      return api(originalRequest);
    }
    return Promise.reject(error);
  },
);
export default api;
