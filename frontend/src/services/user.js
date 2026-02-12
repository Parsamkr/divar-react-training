import api from "@/config/api";

export const getProfile = () =>
  api.get("/user/whoami").then((res) => res || false);
