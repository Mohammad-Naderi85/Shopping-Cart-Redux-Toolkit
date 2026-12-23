import Card from "../components/productsPage/Card";
import Sidebar from "../components/productsPage/Sidebar";

const ProductsPage = () => {
  return (
    <div className="max-w-[1240px] mx-auto px-5 w-full mt-20">
      <h1 className="text-center font-bold text-white text-2xl md:text-3xl">
        Products
      </h1>

      <section className="flex flex-col-reverse md:flex-row justify-between gap-x-10 gap-y-10 mt-10 w-full">
        <main className="w-full md:w-[73%] lg:w-[78%]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card />
            <Card />
            <Card />
            <Card />
          </div>
        </main>
        <Sidebar />
      </section>
    </div>
  );
};

export default ProductsPage;