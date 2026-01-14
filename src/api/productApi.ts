import axiosClient from "./axiosClient";
import type { Product } from "../types/product";

export const productApi = {
  getAll(): Promise<Product[]> {
    return axiosClient.get("/products");
  },

  getById(id: string): Promise<Product> {
    return axiosClient.get(`/products/${id}`);
  },

  update(product: Product): Promise<Product> {
    return axiosClient.put(`/products/${product.id}`, product);
  },
};
