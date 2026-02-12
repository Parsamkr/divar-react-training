import { getAllPosts } from "@/services/post";
import { useQuery } from "@tanstack/react-query";
import React from "react";

import styles from "./Main.module.css";
import Loader from "../modules/Loader";

function Main() {
  const { data, isLoading } = useQuery({
    queryKey: ["all-posts"],
    queryFn: getAllPosts,
  });
  console.log(data);

  return (
    <div className={styles.main}>
      <h4>آخرین آگهی ها</h4>
      {isLoading ? (
        <Loader />
      ) : (
        <div className={styles.container}>
          {data?.data.posts.map((post) => (
            <div key={post._id} className={styles.card}>
              <div className={styles.info}>
                <p>{post.title}</p>
                <div>
                  <span>{post.amount.toLocaleString("fa-IR")}</span>
                  <p>{post.options.city}</p>
                </div>
              </div>
              <img
                src={`http://localhost:3400/${post.images[0]}`}
                alt={post.title}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Main;
