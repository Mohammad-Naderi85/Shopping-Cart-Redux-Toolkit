import { useDispatch } from "react-redux";

import { checkout } from "../../features/cart/cartSlice";

const Sidebar = ({ state }) => {
    const dispatch = useDispatch();
  return (
    <aside className="w-full md:w-[35%] lg:w-[25%] px-5 py-4 bg-slate-900 border border-slate-800 shadow-md shadow-slate-950 rounded-xl">
      <h2 className="text-white font-bold text-md line-clamp-1 pb-3 border-b border-dashed border-slate-300">
        Order Summary
      </h2>
      <ul className="pt-3 space-y-4">
        <li className="flex items-center justify-between text-white font-semibold">
          <span className="text-violet-100 font-semibold flex items-center">
            total:
          </span>
          ${state.total}
        </li>
        <li className="flex items-center justify-between text-white font-semibold">
          <span className="text-violet-100 font-semibold flex items-center">
            Quantity:
          </span>
          {state.itemsCounter}
        </li>
        <li className="flex items-center justify-between text-white font-semibold">
          <span className="text-violet-100 font-semibold flex items-center">
            Status:
          </span>
          {!state.checkout && "Pending ..."}
        </li>
      </ul>
      <button
        className="flex justify-center items-center gap-x-1.5 w-full bg-violet-600 text-white font-semibold p-3 mt-5 rounded-xl cursor-pointer hover:bg-violet-700 transition-all"
        onClick={() => dispatch(checkout())}
      >
        Checkout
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
      </button>
    </aside>
  );
};

export default Sidebar;