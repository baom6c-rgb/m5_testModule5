import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import { fetchCategories } from "../features/categories/categorySlice";
import type { RootState } from "../app/store";
import { useAppDispatch } from "../hooks/useAppDispatch";
import {
  selectFilteredProducts,
  selectProductsSortedByQuantity,
} from "../features/products/productSelector";
import ProductTable from "../components/ProductTable";
import ProductSearch from "../components/ProductSearch";
import "./ProductListPage.css";

export default function ProductListPage() {
  const dispatch = useAppDispatch();

  const [keyword, setKeyword] = useState("");
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const sortedProducts = useSelector(selectProductsSortedByQuantity);

  const filteredProducts = useSelector((state: RootState) =>
    selectFilteredProducts(state, keyword, categoryId)
  );

  const productsToShow =
    keyword || categoryId ? filteredProducts : sortedProducts;

  return (
    <div className="list-page">
      <h2 className="list-title">Danh sách sản phẩm</h2>

      <div className="list-search">
        <ProductSearch
          keyword={keyword}
          categoryId={categoryId}
          onKeywordChange={setKeyword}
          onCategoryChange={setCategoryId}
        />
      </div>

      {productsToShow.length === 0 ? (
        <p className="list-empty">Không tìm thấy sản phẩm</p>
      ) : (
        <ProductTable products={productsToShow} />
      )}
    </div>
  );
}
