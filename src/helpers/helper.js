export const searchProducts = (products, search) => {
  if (!search) return products;
  const searchedProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search),
  );
  return searchedProducts;
};

export const filterProducts = (products, category) => {
  if (!category) return products;

  const filtredProducts = products.filter(
    (product) => product.category === category,
  );
  return filtredProducts;
};

export const createQueryObject = (currentQuery, newQuery) => {
  if (newQuery.category === "all") {
    const { category, ...rest } = currentQuery;
    return rest;
  }
  if (newQuery.search === "") {
    const { search, ...rest } = currentQuery;
    return rest;
  }

  return { ...currentQuery, ...newQuery };
};

export const getInitialQuery = (searchParams) => {
  let query = {};
  const search = searchParams.get("search");
  const category = searchParams.get("category");
  if (search) query.search = search;
  if (category) query.category = category;

  return query;
};

export const sumPrice = (products) =>
  products
    .reduce((total, product) => total + product.price * product.quantity, 0)
    .toFixed(2);
export const sumQuantity = (products) =>
  products.reduce((counter, product) => counter + product.quantity, 0);

export const productQuantity = (state, id) => {
  const index = state.selectedItems.findIndex((item) => item.id === id);
  if (index === -1) return 0;
  else return state.selectedItems[index].quantity;
};
