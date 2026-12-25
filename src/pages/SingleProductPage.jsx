import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import { fetchSingleProduct } from "../features/products/singleProductSlice";
import { productQuantity } from "../helpers/helper";
import {
  addItem,
  decrease,
  increase,
  removeItem,
} from "../features/cart/cartSlice";
import Loading from "../components/Loading";

const SingleProductPage = () => {
  const { id } = useParams();

  const state = useSelector((store) => store);
  const dispatch = useDispatch();

  const quantity = productQuantity(state.cart, +id);

  useEffect(() => {
    dispatch(fetchSingleProduct(+id));
  }, [dispatch, id]);

  if (state.singleProduct.error) {
    return (
      <p className="text-center text-red-500 py-10">
        {state.singleProduct.error}
      </p>
    );
  }
  if (state.singleProduct.loading || state.singleProduct.product.id !== +id) {
    return <Loading color="#7f22fe" size="96" strokeWidth="3" />;
  }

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
              {state.singleProduct.product.title}
            </h1>
            <p className="text-slate-100 leading-9">
              {state.singleProduct.product.description}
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
                {state.singleProduct.product.category}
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
                {state.singleProduct.product.rating.rate} (
                {state.singleProduct.product.rating.count})
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center bg-slate-800 rounded-full py-3 pl-5 pr-4 mt-10 shadow">
            <p className="text-xl font-semibold text-white">
              ${state.singleProduct.product.price}
            </p>
            <div className="flex justify-start items-center gap-x-3">
              {quantity === 1 && (
                <button
                  className="bg-violet-600 text-white p-2 rounded-md cursor-pointer transition-all hover:bg-violet-700"
                  onClick={() =>
                    dispatch(removeItem(state.singleProduct.product))
                  }
                >
                  {/* Remove Button */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                    />
                  </svg>
                </button>
              )}
              {quantity > 1 && (
                <button
                  className="bg-violet-600 text-white p-2 rounded-md cursor-pointer transition-all hover:bg-violet-700"
                  onClick={() =>
                    dispatch(decrease(state.singleProduct.product))
                  }
                >
                  {/* Decrese Button */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14"
                    />
                  </svg>
                </button>
              )}
              {!!quantity && (
                <span className="text-md font-semibold text-white">
                  {quantity}
                </span>
              )}

              {quantity === 0 ? (
                <button
                  className="flex justify-center items-center gap-x-1.5 w-full text-sm bg-violet-600 text-white font-semibold py-3 px-4 rounded-full cursor-pointer transition-all hover:bg-violet-700"
                  onClick={() => dispatch(addItem(state.singleProduct.product))}
                >
                  {/* Add Item */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                    ></path>
                  </svg>
                  Add To Cart
                </button>
              ) : (
                <button
                  className="bg-violet-600 text-white p-2 rounded-md cursor-pointer transition-all hover:bg-violet-700"
                  onClick={() =>
                    dispatch(increase(state.singleProduct.product))
                  }
                >
                  {/* Increse Button */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4.5v15m7.5-7.5h-15"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center w-full md:w-2/5 lg:w-1/5 p-8 bg-slate-900 border border-slate-800 shadow-md shadow-slate-950 rounded-xl">
          <img
            src={state.singleProduct.product.image}
            alt={state.singleProduct.product.title}
          />
        </div>
      </div>
    </main>
  );
};

export default SingleProductPage;
