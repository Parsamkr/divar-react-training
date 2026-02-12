import api from "@/config/api";
import { getCookie } from "@/utils/cookie";

export const getNewTokens = async () => {
  const token = getCookie("refreshToken");
  if (token) {
    try {
      const response = await api.post("/auth/check-refresh-token", {
        refreshToken: token,
      });
      return { response };
    } catch (error) {
      return { error };
    }
  }
};
