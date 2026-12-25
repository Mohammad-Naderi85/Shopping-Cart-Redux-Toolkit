import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/config";

const initialState = {
  loading: false,
  product: {},
  error: "",
};

const fetchSingleProduct = createAsyncThunk(
  "singleProduct/fetchSingleProduct",
  (id) => {
    return api.get(`/products/${+id}`).then((res) => res);
  },
);

const singleProductSlice = createSlice({
  name: "singleProduct",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchSingleProduct.pending, (state, action) => {
        state.loading = true;
        state.error = "";
        console.log("pending");
      })
      .addCase(fetchSingleProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
        state.error = "";
        console.log("fulfilled");
      })
      .addCase(fetchSingleProduct.rejected, (state, action) => {
        state.loading = false;
        state.product = {};
        state.error = action.error.message;
        console.log("rejected");
      });
  },
});

export default singleProductSlice.reducer;
export { fetchSingleProduct };