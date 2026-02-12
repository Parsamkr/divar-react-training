import { Navigate, Route, Routes } from "react-router-dom";
import AuthPage from "@/pages/AuthPage";
import DashboardPage from "@/pages/DashboardPage";
import AdminPage from "@/pages/AdminPage";
import NotFoundPage from "@/pages/NotFoundPage";
import HomePage from "@/pages/HomePage";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "@/services/user";
import { getCategories } from "@/services/admin";
import Loader from "@/components/modules/Loader";
import { getAllPosts } from "@/services/post";

function Router() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["user"],
    queryFn: getProfile,
  });

  useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  useQuery({
    queryKey: ["all-posts"],
    queryFn: getAllPosts,
  });

  if (isLoading) return <Loader />;
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route
        path="/auth"
        element={data ? <Navigate to="/dashboard" /> : <AuthPage />}
      />
      <Route
        path="/dashboard"
        element={
          data ? (
            <DashboardPage />
          ) : (
            <Navigate to="/auth" state={{ from: "/dashboard" }} />
          )
        }
      />
      <Route
        path="/admin"
        element={
          data?.data.role === "ADMIN" ? (
            <AdminPage />
          ) : (
            <Navigate to="/dashboard" />
          )
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default Router;
