import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/services/admin";

import styles from "./AddPost.module.css";
import axios from "axios";
import { getCookie } from "@/utils/cookie";
import toast from "react-hot-toast";

function AddPost() {
  const { data } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const submitHandler = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const newFormData = new FormData();
    newFormData.append("title_post", formData.get("title"));
    newFormData.append("description", formData.get("content"));
    newFormData.append("amount", formData.get("amount"));
    newFormData.append("city", formData.get("city"));
    newFormData.append("category", formData.get("category"));
    newFormData.append("images", formData.get("image"));

    const token = getCookie("accessToken");
    axios
      .post(`${import.meta.env.VITE_API_BASE_URL}/post/create`, newFormData, {
        headers: {
          contentType: "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => toast.success(res.data.message))
      .catch((err) => toast.error(err.response.data.message));
    e.target.reset();
  };

  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <h3>افزودن آگهی</h3>
      <label htmlFor="title">عنوان</label>
      <input type="text" id="title" name="title" placeholder="عنوان" />
      <label htmlFor="content">توضیحات</label>
      <textarea id="content" name="content" placeholder="توضیحات" />
      <label htmlFor="amount">قیمت</label>
      <input type="number" id="amount" name="amount" placeholder="قیمت" />
      <label htmlFor="city">شهر</label>
      <input type="text" id="city" name="city" placeholder="شهر" />
      <label htmlFor="category">دسته بندی</label>
      <select name="category" id="category">
        {data?.data.map((category) => (
          <option key={category._id} value={category._id}>
            {category.name}
          </option>
        ))}
      </select>
      <label htmlFor="image">تصویر</label>
      <input type="file" id="image" name="image" />
      <button type="submit">افزودن</button>
    </form>
  );
}

export default AddPost;
