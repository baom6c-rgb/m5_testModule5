import axiosClient from "./axiosClient";
import type { Category } from "../types/category";

export const categoryApi = {
  getAll(): Promise<Category[]> {
    return axiosClient.get("/categories");
  },
};
