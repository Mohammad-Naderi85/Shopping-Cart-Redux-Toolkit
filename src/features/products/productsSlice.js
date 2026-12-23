import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/config";


const initialState = {
    loading: false,
    products: [],
    error: "",
};

const fetchProducts = createAsyncThunk("products/fetchProducts", () => {
    return api.get("/products")
        .then((res) => res);
});

const productSlice = createSlice({
    name: "products",
    initialState,
    // extraReducers: {},
});

export default productSlice.reducer;
export { fetchProducts };