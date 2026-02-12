import styles from "./CategoryForm.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCategory } from "@/services/admin";
import toast from "react-hot-toast";

function CategoryForm() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: addCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("دسته بندی با موفقیت اضافه شد");
    },
    onError: () => {
      toast.error("خطا در اضافه کردن دسته بندی");
    },
  });

  const submitHandler = (e) => {
    e.preventDefault();

    const headers = new FormData(e.target);
    const form = Object.fromEntries(headers);

    if (!form.name || !form.slug || !form.icon) return;
    mutate(form);
    e.target.reset();
  };

  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <h3>دسته بندی جدید</h3>
      <label htmlFor="name">نام دسته</label>
      <input type="text" id="name" name="name" placeholder="نام دسته" />
      <label htmlFor="slug">اسلاگ</label>
      <input type="text" id="slug" name="slug" placeholder="اسلاگ" />
      <label htmlFor="icon">آیکون</label>
      <input type="text" id="icon" name="icon" placeholder="آیکون" />
      <button type="submit" disabled={isPending}>
        {isPending ? "در حال ارسال" : "ثبت"}
      </button>
    </form>
  );
}

export default CategoryForm;
