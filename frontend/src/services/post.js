import api from "@/config/api";

export const getPosts = () => api.get("/post/my");
export const getAllPosts = () => api.get("/");
