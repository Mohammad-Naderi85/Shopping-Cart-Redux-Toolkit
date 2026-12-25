import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import emptyCart from "../assets/empty-cart.webp"
import Sidebar from "../components/cartPage/Sidebar";
import BasketCard from "../components/cartPage/BasketCard";

const CartPage = () => {
  const state = useSelector((store) => store.cart);
  const dispatch = useDispatch();

  return (
    <div className="max-w-[1240px] mx-auto px-5 py-10 w-full">
      {!state.selectedItems.length ? (
        <main className="flex flex-col justify-center items-center text-center">
          <img src={emptyCart} alt="Empty Cart" />
          <h1 className="text-4xl font-bold text-white mt-5">
            Your Cart is Empty!
          </h1>
          <p className="mt-5 text-slate-100 text-lg">
            Start shopping and add your favorite items !
          </p>
          <Link
            to="/products"
            className="bg-violet-600 py-3 px-5 rounded-xl mt-5 flex items-center gap-x-1.5 text-md text-white transition-all hover:bg-violet-700"
          >
            Go To Shop
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4 rotate-180"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
          </Link>
        </main>
      ) : (
        <>
          <Link
            to="/products"
            className="mb-5 inline-flex justify-start w-auto items-center gap-x-1.5 text-sm text-slate-500 transition-all hover:text-orange-500"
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
          <main className="w-full flex flex-col-reverse md:flex-row items-start justify-between gap-x-5 gap-y-8">
            <div className="w-full md:w-[65%] lg:w-[75%] flex flex-col justify-between bg-slate-900 border border-slate-800 shadow-md shadow-slate-950 rounded-xl p-5 space-y-5 shadow">
              {state.selectedItems.map((item) => (
                <BasketCard state={state} data={item} key={item.id} />
              ))}
            </div>
            <Sidebar state={state} />
          </main>
        </>
      )}
    </div>
  );
};

export default CartPage;