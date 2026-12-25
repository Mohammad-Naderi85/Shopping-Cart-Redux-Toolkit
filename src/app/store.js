import { configureStore } from "@reduxjs/toolkit";

import productsSlice from "../features/products/productsSlice";
import singleProductSlice from "../features/products/singleProductSlice";
import cartSlice from "../features/cart/cartSlice";

const store = configureStore({
  reducer: {
    products: productsSlice,
    singleProduct: singleProductSlice,
    cart: cartSlice,
  },
});

export default store;