import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
// import Register from './pages/Register';
import Dettail_product from "./components/Detail_product";
// import Category from './pages/Category';
import Categories from './pages/Categories';
import { CartProvider } from './context/CartContext';
import FilterProducts from './components/FilterProducts';
import ProductSlider from './pages/ProductSlider';
import ProductCard from './components/ProductCard';
import BreadcrumbsNav from "./components/BreadcrumbsNav";
import { Navigate } from "react-router-dom";
import Payments from "./Payments";
import { Toaster } from "react-hot-toast";

function App() {

  return (
<CartProvider>
  <Router>
    <Toaster
      position="top-left"
      toastOptions={{
        style: {
          // direction: "rtl",
          // fontFamily: "inherit",
        },
      }}
    />

    {/* ✅ الـ wrapper الرئيسي للصفحة */}
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* ✅ الهيدر */}
      <Navbar />
      <div className="h-24" />

      <BreadcrumbsNav />

      {/* ✅ المحتوى الرئيسي بياخذ كل المساحة المتبقية */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:id" element={<ProductCard />} />
          <Route path="/new-arrivals" element={<Navigate to="/new-arrivals/isFeatured" />} />
          <Route path="/new-arrivals/:id" element={<ProductCard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/category" element={<Categories />} />
          <Route path="/Payment" element={<Payments />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/product/:id" element={<Dettail_product />} />
          <Route path="/login" element={<Login />} />
          {/* <Route path="/register" element={<Register />} /> */}
          <Route path="/FilterProducts" element={<FilterProducts />} />
          <Route path="/ProductSlider" element={<ProductSlider />} />
        </Routes>
      </main>

      {/* ✅ الفوتر دائمًا بأسفل الصفحة */}
      <Footer />
    </div>
  </Router>
</CartProvider>

  );
}

export default App;
