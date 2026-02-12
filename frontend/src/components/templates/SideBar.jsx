import { useQuery } from "@tanstack/react-query";
import React from "react";
import Loader from "../modules/Loader";
import { getCategories } from "@/services/admin";
import styles from "./SideBar.module.css";

function SideBar() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
  });

  return (
    <div className={styles.sidebar}>
      <h4>دسته بندی ها</h4>
      {isLoading ? (
        <Loader />
      ) : (
        <ul>
          {data?.data?.map((category) => (
            <li key={category._id}>
              <img src={`${category.icon}.svg`} />
              <p>{category.name}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SideBar;
