import AddPost from "@/components/templates/AddPost";
import PostList from "@/components/templates/PostList";
import React from "react";

function DashboardPage() {
  return (
    <div>
      <PostList />
      <AddPost />
    </div>
  );
}

export default DashboardPage;
