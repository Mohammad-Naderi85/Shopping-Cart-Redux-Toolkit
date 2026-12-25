import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {
  const { itemsCounter } = useSelector((store) => store.cart);
  return (
    <header className="px-5 mt-10">
      <div className="max-w-[1240px] mx-auto bg-slate-900 border border-slate-800 py-5 px-6 md:py-7 md:px-10 rounded-full shadow-md shadow-slate-950 flex justify-between items-center">
        <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold">
          <Link to="/">LOGO</Link>
        </h1>
        <div className="relative">
          <Link
            to="/cart"
            className="bg-violet-600 text-white p-2 rounded-xl inline-block transition-all hover:bg-violet-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
          </Link>
          {!!itemsCounter && (
            <span className="flex items-center justify-center w-6 h-6 bg-violet-100 shadow absolute -top-[12px] -right-[9px] p-2 rounded-full text-slate-700">
              {itemsCounter}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
