import CategoryFilter from "./CategoryFilter";
import SearchBox from "./SearchBox";

const Sidebar = () => {
  return (
    <aside className="w-full md:w-[27%] lg:w-[22%] space-y-6">
      <SearchBox />
      <CategoryFilter />
    </aside>
  );
};

export default Sidebar;