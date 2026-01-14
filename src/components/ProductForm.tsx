import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { productSchema } from "../utils/validation";
import type { Product } from "../types/product";
import type { Category } from "../types/category";
import styles from "./ProductForm.module.css";

interface ProductFormValues {
  id: string;
  name: string;
  importDate: string;
  quantity: number;
  categoryId: string;
}

interface Props {
  initialData: Product;
  categories: Category[];
  onSubmit: (data: Product) => void;
}

export default function ProductForm({
  initialData,
  categories,
  onSubmit,
}: Props) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: yupResolver(productSchema),
  });

  useEffect(() => {
    setValue("id", initialData.id);
    setValue("name", initialData.name);
    setValue("importDate", initialData.importDate);
    setValue("quantity", initialData.quantity);
    setValue("categoryId", initialData.categoryId);
  }, [initialData, setValue]);

  const handleFormSubmit = (data: ProductFormValues) => {
    onSubmit({
      id: data.id,
      name: data.name,
      importDate: data.importDate,
      quantity: Number(data.quantity),
      categoryId: data.categoryId,
    });
  };

  const handleBack = () => {
  navigate(-1);
};


  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <input type="hidden" {...register("id")} />

      <div className={styles.formGroup}>
        <label className={styles.label}>Tên sản phẩm</label>
        <input className={styles.input} {...register("name")} />
        <p className={styles.error}>{errors.name?.message}</p>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Ngày nhập</label>
        <input
          type="date"
          className={styles.input}
          {...register("importDate")}
        />
        <p className={styles.error}>{errors.importDate?.message}</p>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Số lượng</label>
        <input
          type="number"
          className={styles.input}
          {...register("quantity")}
        />
        <p className={styles.error}>{errors.quantity?.message}</p>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Loại sản phẩm</label>
        <select
          className={styles.select}
          {...register("categoryId")}
        >
          <option value="">-- Chọn loại --</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <p className={styles.error}>{errors.categoryId?.message}</p>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.backButton}
          onClick={handleBack}
        >
          Quay lại
        </button>

        <button
          type="submit"
          className={styles.submitButton}
        >
          Cập nhật
        </button>
      </div>
    </form>
  );
}
