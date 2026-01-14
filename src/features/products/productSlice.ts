import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Product } from "../../types/product";
import { productApi } from "../../api/productApi";

interface ProductState {
  items: Product[];
  loading: boolean;
}

const initialState: ProductState = {
  items: [],
  loading: false,
};

// Fetch danh sách sản phẩm
export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async () => {
    return await productApi.getAll();
  }
);

// Update sản phẩm
export const updateProduct = createAsyncThunk(
  "products/update",
  async (product: Product) => {
    return await productApi.update(product);
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
      })

      // update
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (p) => p.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export default productSlice.reducer;
