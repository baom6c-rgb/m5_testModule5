import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Category } from "../../types/category";
import { categoryApi } from "../../api/categoryApi";

interface CategoryState {
  items: Category[];
  loading: boolean;
}

const initialState: CategoryState = {
  items: [],
  loading: false,
};

// Fetch categories
export const fetchCategories = createAsyncThunk(
  "categories/fetchAll",
  async () => {
    return await categoryApi.getAll();
  }
);

const categorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default categorySlice.reducer;
