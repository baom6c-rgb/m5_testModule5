import type { RootState } from "../../app/store";
import type { Product } from "../../types/product";

// Sort tăng dần theo số lượng (Yêu cầu 1)
export const selectProductsSortedByQuantity = (
  state: RootState
): Product[] => {
  return [...state.products.items].sort(
    (a, b) => a.quantity - b.quantity
  );
};

// Search kết hợp tên + loại (Yêu cầu 3)
export const selectFilteredProducts = (
  state: RootState,
  keyword: string,
  categoryId: string
): Product[] => {
  return state.products.items.filter((product) => {
    const matchName = product.name
      .toLowerCase()
      .includes(keyword.toLowerCase());

    const matchCategory =
      !categoryId || product.categoryId === categoryId;

    return matchName && matchCategory;
  });
};
