import CategoryFilter from "./CategoryFilter";
import SearchBox from "./SearchBox";

const Sidebar = ({ query, setQuery, search, setSearch }) => {
  return (
    <aside className="w-full md:w-[27%] lg:w-[22%] space-y-6">
      <SearchBox
        query={query}
        setQuery={setQuery}
        search={search}
        setSearch={setSearch}
      />
      <CategoryFilter query={query} setQuery={setQuery} />
    </aside>
  );
};

export default Sidebar;