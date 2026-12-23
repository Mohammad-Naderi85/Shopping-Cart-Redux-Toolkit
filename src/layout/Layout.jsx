import Footer from "../components/Footer";
import Header from "../components/Header";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col justify-between items-stretch min-h-screen w-full">
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
