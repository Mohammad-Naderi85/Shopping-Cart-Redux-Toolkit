import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RotatingLines } from "react-loader-spinner";
import { useSearchParams } from "react-router-dom";

import Card from "../components/productsPage/Card";
import Sidebar from "../components/productsPage/Sidebar";
import { fetchProducts } from "../features/products/productsSlice";
import {
  filterProducts,
  getInitialQuery,
  searchProducts,
} from "../helpers/helper";

const ProductsPage = () => {
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [query, setQuery] = useState({});
  const [search, setSearch] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const { loading, products, error } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  useEffect(() => {
    setQuery(getInitialQuery(searchParams));
    if (products.length) {
      setDisplayedProducts(products);
    }
  }, [products]);

  useEffect(() => {
    setSearch(query.search || "");
    setSearchParams(query);
    let finalProducts = searchProducts(products, query.search);
    finalProducts = filterProducts(finalProducts, query.category);
    setDisplayedProducts(finalProducts);
  }, [query]);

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
            {!displayedProducts.length ? (
              <p className="text-center text-white text-xl mt-10">
                Not Found !
              </p>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {displayedProducts.map((product) => (
                    <Card key={product.id} data={product} />
                  ))}
                </div>
              </>
            )}
          </main>
          <Sidebar
            query={query}
            setQuery={setQuery}
            search={search}
            setSearch={setSearch}
          />
        </section>
      )}
    </div>
  );
};

export default ProductsPage;
