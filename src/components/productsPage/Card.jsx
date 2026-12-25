import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { productQuantity } from "../../helpers/helper";
import {
  addItem,
  increase,
  decrease,
  removeItem,
} from "../../features/cart/cartSlice";

const Card = ({ data }) => {
  const state = useSelector((store) => store.cart);
  const dispatch = useDispatch();
  const quantity = productQuantity(state, data.id);

  return (
    <article className="w-full bg-slate-900 border-slate-950 rounded-xl py-3 px-4 shadow-md shadow-slate-950 relative flex flex-col justify-between">
      <div className="w-full">
        <Link to={`/products/${data.id}`}>
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-44 object-contain mx-auto text-center"
          />
        </Link>
        <h3 className="line-clamp-1 font-semibold text-white mt-5 transition-all hover:text-violet-600">
          <Link to={`/products/${data.id}`}>{data.title}</Link>
        </h3>
        <div className="absolute top-4 inline-flex items-center gap-x-1 text-xs bg-violet-200 text-violet-500 w-auto rounded-full px-2 pt-1 pb-[5px]">
          <span className="mb-[-.5px]">{data.category}</span>
        </div>
        <p className="font-semibold text-slate-200 mt-5">${data.price}</p>
      </div>
      <div className="flex justify-end items-center gap-x-3 pb-1 mt-4">
        {quantity === 1 && (
          <button
            className="bg-violet-600 text-white p-2 rounded-md cursor-pointer transition-all hover:bg-violet-700"
            onClick={() => dispatch(removeItem(data))}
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
            onClick={() => dispatch(decrease(data))}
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
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
            </svg>
          </button>
        )}
        {!!quantity && <span className="text-white">{quantity}</span>}

        {quantity === 0 ? (
          <button
            className="flex justify-center items-center gap-x-1.5 w-full text-sm bg-violet-600 text-white font-semibold p-3 rounded-xl cursor-pointer transition-all hover:bg-violet-700"
            onClick={() => dispatch(addItem(data))}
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
            onClick={() => dispatch(increase(data))}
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
    </article>
  );
};

export default Card;