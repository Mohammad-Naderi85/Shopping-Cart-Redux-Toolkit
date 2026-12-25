import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/products/productsSlice";
import singleProductReducer from "../features/products/singleProductSlice";
import cartReducer from "../features/cart/cartSlice";

const store = configureStore({
  reducer: {
    products: productsReducer,
    singleProduct: singleProductReducer,
    cart: cartReducer,
  },
});

export default store;
