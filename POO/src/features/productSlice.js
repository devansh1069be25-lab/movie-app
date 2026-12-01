import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
    "fetch/product",
    async () => {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        return data;
    }
)

const productSlice = createSlice({
  name: "product",
  initialState: {
    items: [],
    loading: false,
    error: null
  },

  reducers:{},

  extraReducers: (builder) => {
    
    builder.addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
    })
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
    })
    builder.addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch products";
    })
  }

})

export default productSlice.reducer;