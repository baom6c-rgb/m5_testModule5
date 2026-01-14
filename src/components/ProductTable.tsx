import type { Product } from "../types/product";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { formatDate } from "../utils/date";
import { useNavigate } from "react-router-dom";
import styles from "./ProductTable.module.css";

interface Props {
  products: Product[];
}

export default function ProductTable({ products }: Props) {
  const navigate = useNavigate();
  const categories = useSelector(
    (state: RootState) => state.categories.items
  );

  const getCategoryName = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId)?.name || "";
  };

  return (
    <table className={styles.table}>
      <thead className={styles.thead}>
        <tr>
          <th className={styles.th}>Mã SP</th>
          <th className={styles.th}>Tên sản phẩm</th>
          <th className={styles.th}>Ngày nhập</th>
          <th className={styles.th}>Số lượng</th>
          <th className={styles.th}>Loại</th>
          <th className={styles.th}>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id} className={styles.tr}>
            <td className={styles.td}>{p.id}</td>
            <td className={styles.td}>{p.name}</td>
            <td className={styles.td}>
              {formatDate(p.importDate)}
            </td>
            <td className={styles.td}>{p.quantity}</td>
            <td className={styles.td}>
              {getCategoryName(p.categoryId)}
            </td>
            <td className={styles.td}>
              <button
                className={styles.actionButton}
                onClick={() =>
                  navigate(`/products/${p.id}/edit`)
                }
              >
                Sửa
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
