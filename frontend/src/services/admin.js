import api from "@/config/api";

export const addCategory = async (data) => api.post("/category", data);
export const getCategories = async () => api.get("/category");
