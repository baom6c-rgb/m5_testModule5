import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductListPage from "../pages/ProductListPage";
import ProductEditPage from "../pages/ProductEditPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductListPage />} />
        <Route path="/products/:id/edit" element={<ProductEditPage />} />
      </Routes>
    </BrowserRouter>
  );
}
