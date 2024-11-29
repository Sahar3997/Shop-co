import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBagIcon, MagnifyingGlassIcon, UserIcon } from "@heroicons/react/24/outline";
import logo from "../assets/Weheartit-icon.png";
import CartModal from "./CartModal";
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const location = useLocation();
  const { getCartCount } = useCart();

  // عند النزول الاسفل يظهر الناف بار fixed
  useEffect(() => {
    const handleScroll = () => {
      setShowNavbar(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // اغلاق الناف بار في الشاشات الصغيرة عند فتح صفحة اخرى
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

   
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          showNavbar 
            ? "bg-white/100 shadow-lg" 
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto lg:px-4">
          <div className="flex justify-between items-center h-16 px-4">
            {/* Logo */}
            <Link
              to="/"
              className="text-2xl flex items-center font-bold text-gray-800 hover:scale-105 transition-transform duration-300"
            >
              <img 
                src={logo} 
                className="w-11 h-11 hover:rotate-12 transition-transform duration-300" 
                alt="Dress Store Logo" 
              />
              <span className="ml-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Dress Store
              </span>
            </Link>

            {/* Center Navigation */}
            <div className="hidden md:flex items-center justify-center flex-1">
              <div className="flex items-center space-x-1">
                {[
                  { path: "/", label: "Home" },
                  { path: "/products", label: "Products" }
                ].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 relative group ${
                      isActive(item.path)
                        ? "text-white bg-gradient-to-r from-purple-600 to-pink-600"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {item.label}
                    {!isActive(item.path) && (
                      <span className="absolute inset-0 w-full h-full rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    )}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center space-x-2">
              {/* Search Button */}
              <button
                onClick={() => setShowSearch(!showSearch)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
              >
                <MagnifyingGlassIcon className="h-6 w-6 text-gray-600" />
              </button>

              {/* User Button */}
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200">
                <UserIcon className="h-6 w-6 text-gray-600" />
              </button>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 relative"
              >
                <ShoppingBagIcon className="h-6 w-6 text-gray-600" />
                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {getCartCount()}
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden relative z-50 w-10 h-10 focus:outline-none group"
              onClick={() => setIsOpen(!isOpen)}
            >
              <div className="relative flex overflow-hidden items-center justify-center rounded-full w-[50px] h-[50px] transform transition-all ring-0 ring-gray-300 hover:ring-8 group-focus:ring-4 ring-opacity-30 duration-200 shadow-md">
                <div className="flex flex-col justify-between w-[20px] h-[20px] transform transition-all duration-300 origin-center overflow-hidden">
                  <div className={`bg-gray-700 h-[2px] w-7 transform transition-all duration-300 origin-left ${isOpen ? "rotate-[42deg] translate-y-6" : ""}`} />
                  <div className={`bg-gray-700 h-[2px] w-7 rounded transform transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
                  <div className={`bg-gray-700 h-[2px] w-7 transform transition-all duration-300 origin-left ${isOpen ? "-rotate-[42deg] -translate-y-6" : ""}`} />
                </div>
              </div>
            </button>
          </div>

          {/* Search Overlay */}
          
          <div className={`absolute inset-x-0 top-full  shadow-lg transform    
           ${showNavbar ? "bg-white/100 shadow-lg" 
            : "bg-transparent"} transition-all duration-300 ${showSearch ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
            <div className="container mx-auto px-4 py-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="ابحثي عن الفساتين..."
                  className={`w-full py-3 px-4 pr-12 rounded-lg  border border-transparent focus:border-purple-500  focus:ring-2 focus:ring-purple-200 transition-all duration-300 placeholder-gray-500 text-right  ${showNavbar ? "bg-white/100 shadow-lg" 
            : "bg-transparent"}`}
                  dir="rtl"
                />
                <MagnifyingGlassIcon className="h-6 w-6 text-gray-500 absolute right-4 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden fixed inset-0 bg-white/80 backdrop-blur-xl transform transition-transform duration-300 z-40 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 text-2xl font-medium">
          {[
            { path: "/", label: "Home" },
            { path: "/products", label: "Products" }
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isActive(item.path)
                  ? "text-white bg-gradient-to-r from-purple-600 to-pink-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <CartModal isOpen={isCartOpen} setIsOpen={setIsCartOpen} />
    </>
  );
};

export default Navbar;
