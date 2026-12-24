import { configureStore } from "@reduxjs/toolkit";

import productsSlice from "../features/products/productsSlice";
import singleProductSlice from "../features/products/singleProductSlice";

const store = configureStore({
  reducer: {
    products: productsSlice,
    singleProduct: singleProductSlice,
  },
});

export default store;