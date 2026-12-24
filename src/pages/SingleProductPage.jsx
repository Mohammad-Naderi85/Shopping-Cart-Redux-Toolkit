import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { RotatingLines } from "react-loader-spinner";

import { fetchSingleProduct } from "../features/products/singleProductSlice";

const SingleProductPage = () => {
  const { id } = useParams();

  const store = useSelector((store) => store.singleProduct);
  const dispatch = useDispatch();
  console.log(store.product.title);
  useEffect(() => {
    dispatch(fetchSingleProduct(+id));
  }, [dispatch, id]);

  if (store.error) return <p className="text-center text-red-500 py-10">{store.error}</p>;
  if (store.loading || store.product.id !== +id) {
    return (
      <div className="flex justify-center mt-10">
        <RotatingLines height="96" width="96" color="#7f22fe" strokeWidth={3} />
      </div>
    );
  };

  return (
    <main className="max-w-[1240px] mx-auto px-5 py-10">
      <Link
        to="/products"
        className="bg-violet-600 px-3 py-2 rounded-xl mb-5 inline-flex items-center gap-x-1.5 text-sm text-white transition-all hover:bg-violet-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
          />
        </svg>
        Back To Shop
      </Link>
      <div className="flex flex-col-reverse md:flex-row justify-between items-start md:items-stretch gap-x-5 gap-y-8">
        <div className="w-full md:w-3/5 lg:w-4/5 flex flex-col justify-between bg-slate-900 border border-slate-800 shadow-md shadow-slate-950 rounded-xl p-5 space-y-5">
          <div className="space-y-5">
            <h1 className="text-xl md:text-2xl font-bold text-white leading-10">
              {store.product.title}
            </h1>
            <p className="text-slate-100 leading-9">
              {store.product.description}
            </p>
            <div className="flex items-center gap-x-3">
              <div className="bg-violet-200 text-violet-500 rounded-full py-1 px-3 flex items-center gap-x-1.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4"
                >
                  <path
                    d="M5 10H7C9 10 10 9 10 7V5C10 3 9 2 7 2H5C3 2 2 3 2 5V7C2 9 3 10 5 10Z"
                    stroke="#8e51ff"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M17 10H19C21 10 22 9 22 7V5C22 3 21 2 19 2H17C15 2 14 3 14 5V7C14 9 15 10 17 10Z"
                    stroke="#8e51ff"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M17 22H19C21 22 22 21 22 19V17C22 15 21 14 19 14H17C15 14 14 15 14 17V19C14 21 15 22 17 22Z"
                    stroke="#8e51ff"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M5 22H7C9 22 10 21 10 19V17C10 15 9 14 7 14H5C3 14 2 15 2 17V19C2 21 3 22 5 22Z"
                    stroke="#8e51ff"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                  />
                </svg>
                {store.product.category}
              </div>

              <div className="bg-violet-200 text-violet-500 rounded-full py-1 px-3 flex items-center gap-x-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                  />
                </svg>
                {store.product.rating.rate} ({store.product.rating.count})
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center bg-slate-800 rounded-full py-3 pl-5 pr-4 mt-10 shadow">
            <p className="text-xl font-semibold text-white">
              ${store.product.price}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center w-full md:w-2/5 lg:w-1/5 p-8 bg-slate-900 border border-slate-800 shadow-md shadow-slate-950 rounded-xl">
          <img src={store.product.image} alt={store.product.title} />
        </div>
      </div>
    </main>
  );
};

export default SingleProductPage;