import { categories } from "../../constants/list";
import { createQueryObject } from "../../helpers/helper";

const CategoryFilter = ({ query, setQuery }) => {
  const categoryHandler = (e) => {
    if (e.target.tagName !== "LI") return;
    const category = e.target.innerText.toLowerCase();

    setQuery((query) => createQueryObject(query, { category }));
  };

  return (
    <div className="w-full bg-slate-900 border-slate-950 rounded-xl py-3 px-4 shadow-md shadow-slate-950">
      <h3 className="text-white text-lg font-semibold border-b border-slate-700 pb-2">
        Categories
      </h3>
      <ul className="mt-3" onClick={categoryHandler}>
        {categories.map((item) => (
          <li
            className={`rounded-xl py-2 px-3 text-md cursor-pointer transition-all my-2 ${(item.category.toLowerCase() === query.category) || (!query.category && item.category === "All") ? "bg-violet-200 text-violet-500" : "text-white hover:bg-violet-700/15"}`}
            key={item.id}
          >
            {item.category}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryFilter;
