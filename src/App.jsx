import { Navigate, Route, Routes } from "react-router-dom";

import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";
import NotFound from "./pages/NotFound";
import SingleProductPage from "./pages/SingleProductPage";
import Layout from "./layout/Layout";

const App = () => {
  return (
    <Layout>
      <Routes>
          <Route index element={<Navigate to="/products" />}  />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<SingleProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
};

export default App;