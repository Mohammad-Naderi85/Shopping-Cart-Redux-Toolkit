import { Link } from "react-router-dom";

const Card = () => {
  const data = {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    rating: { rate: 3.9, count: 120 },
  };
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
      <div className="pb-1">
        <button className="flex justify-center items-center gap-x-1.5 w-full text-sm bg-violet-600 text-white font-semibold p-3 mt-5 rounded-xl cursor-pointer transition-all hover:bg-violet-700">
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
      </div>
    </article>
  );
};

export default Card;