import { Navigate, Route, Routes } from "react-router-dom";

import ProductsPage from "./pages/ProductsPage";
import CartPage from "../../Simple-Shop/src/pages/CartPage";
import NotFound from "./pages/NotFound";
import SingleProductPage from "./pages/SingleProductPage";

const App = () => {
  return (
    <Routes>
      <Route index element={<Navigate to="/products" />}  />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:id" element={<SingleProductPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;