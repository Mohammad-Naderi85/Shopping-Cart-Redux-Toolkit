import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Audio, RotatingLines } from "react-loader-spinner";

import Card from "../components/productsPage/Card";
import Sidebar from "../components/productsPage/Sidebar";
import { fetchProducts } from "../features/products/productsSlice";

const ProductsPage = () => {
  const { loading, products, error } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  console.log(products)
  return (
    <div className="max-w-[1240px] mx-auto px-5 w-full mt-10">
      <h1 className="text-center font-bold text-white text-2xl md:text-3xl">
        Products
      </h1>

      {loading ? (
        <div className="flex justify-center mt-10">
          <RotatingLines
            visible={true}
            height="96"
            width="96"
            color="#7f22fe"
            strokeWidth="3"
            animationDuration="0.75"
            ariaLabel="rotating-lines-loading"
            />
        </div>
      ) : (
        <section className="flex flex-col-reverse md:flex-row justify-between gap-x-10 gap-y-10 mt-10 w-full">
          <main className="w-full md:w-[73%] lg:w-[78%]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <Card data={product} />
              ))}
            </div>
          </main>
          <Sidebar />
        </section>
      )}
    </div>
  );
};

export default ProductsPage;