import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/services/admin";
import Loader from "../modules/Loader";

import styles from "./CategoryList.module.css";

function CategoryList() {
  const { data, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  return (
    <div className={styles.list}>
      <h3>دسته بندی ها</h3>
      {isLoading ? (
        <Loader />
      ) : (
        data?.data.map((category) => (
          <div key={category._id}>
            <img
              src={`${category.icon}.svg`}
              alt={category.name}
              onError={(e) => (e.target.src = "home.svg")}
            />
            <h5>{category.name}</h5>
            <p>{category.slug}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default CategoryList;
