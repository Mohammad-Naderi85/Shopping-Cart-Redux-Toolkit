import { createQueryObject } from "../../helpers/helper";

const SearchBox = ({ query, setQuery, search, setSearch }) => {
  const searchHandler = (e) => {
    e.preventDefault();
    setQuery((query) => createQueryObject(query, { search }));
  };

  return (
    <form className="relative w-full" onSubmit={searchHandler}>
      <input
        type="text"
        placeholder="Search ..."
        className="w-full bg-slate-900 border border-slate-950 rounded-xl text-md text-white py-3 pr-3 pl-4 shadow-md shadow-slate-950 focus:outline-violet-600 focus:outline-2 focus:outline-offset-4"
        value={search}
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
      />
      <button
        type="submit"
        className="text-slate-400 absolute top-3 right-3 cursor-pointer"
      >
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
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
      </button>
    </form>
  );
};

export default SearchBox;
