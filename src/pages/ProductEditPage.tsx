import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { fetchCategories } from "../features/categories/categorySlice";
import { updateProduct } from "../features/products/productSlice";
import ProductForm from "../components/ProductForm";
import type { Product } from "../types/product";
import "./ProductEditPage.css";

export default function ProductEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const product = useSelector((state: RootState) =>
    state.products.items.find((p) => p.id === id)
  );

  const categories = useSelector(
    (state: RootState) => state.categories.items
  );

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories.length]);

  if (!product) {
    return <p className="edit-not-found">Không tìm thấy sản phẩm</p>;
  }

  const handleSubmit = async (data: Product) => {
    await dispatch(updateProduct(data));
    alert("Cập nhật sản phẩm thành công");
    navigate("/");
  };

  return (
    <div className="edit-page">
      <h2 className="edit-title">Cập nhật sản phẩm</h2>

      <ProductForm
        initialData={product}
        categories={categories}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
