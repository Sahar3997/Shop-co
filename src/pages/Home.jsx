import { useState, useEffect } from "react";
import { HeartIcon } from "@heroicons/react/16/solid";
import {  ShoppingBagIcon } from "@heroicons/react/24/outline";

import Category from "./Category";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import AddToCartModal from "../components/AddToCartModal";
import ProductSlider from "./ProductSlider";
import Categories from'./Categories';
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "@splidejs/react-splide/css";
import {  featuredDresses, heroImages } from "./data";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard"; // تأكد من المسار الصحيح

const Home = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showLogo, setShowLogo] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { addToCart } = useCart();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // const addToCart = (dress) => {
  //   // Show logo and modal
  //   setShowLogo(true);
  //   setShowModal(true);

  //   // Hide logo after 3 seconds
  //   setTimeout(() => {
  //     setShowLogo(false);
  //   }, 3000);
  // };
  const handleAddToCart = (product) => {
    setShowLogo(true);
    setShowModal(true);
    addToCart(product, 1);
    // Hide logo after 3 seconds
    setTimeout(() => {
      setShowLogo(false);
    }, 3000);
  };
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Logo Animation */}
      <AnimatePresence>
        {showLogo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50"
          >
            <img
              src="https://weheartit.com/assets/favicon-196c922096f87b9e7fcf2f6d9e475d3a.png"
              alt="Logo"
              className="w-16 h-16 drop-shadow-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
      {/* Hero Section */}
      <div className="relative bg-gray-900 min-h-screen overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={image.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            aria-hidden={index !== currentImageIndex}
          >
            {/* الصورة الخلفية */}
            <img
              src={image.url}
              alt={image.subtitle}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-[15000ms] ease-linear"
              style={{
                transform:
                  index === currentImageIndex ? "scale(1.05)" : "scale(1.02)",
                willChange: "transform",
              }}
            />

            {/* تدرج لوني فوق الصورة */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60 pointer-events-none" />

            {/* المحتوى النصي */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-8">
              <div className="max-w-3xl md:max-w-4xl mx-auto">
                {image.badges && (
                  <div className="flex justify-center flex-wrap gap-2 mb-4">
                    {image.badges.map((badge, i) => (
                      <span
                        key={i}
                        className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs sm:text-sm font-medium animate-fadeInUp"
                        style={{
                          animationDelay: `${0.8 + i * 0.1}s`,
                          animationFillMode: "forwards",
                        }}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}

                <h1
                  className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-white opacity-0 animate-fadeInUp"
                  style={{
                    animationDelay: "0.5s",
                    animationFillMode: "forwards",
                    textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                  }}
                >
                  <span className="block mb-2">{image.title}</span>
                  <span className="block text-xl sm:text-2xl md:text-3xl text-gray-200 font-normal">
                    {image.subtitle}
                  </span>
                </h1>

                <p
                  className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 opacity-0 animate-fadeInUp mx-auto max-w-2xl"
                  style={{
                    animationDelay: "0.8s",
                    animationFillMode: "forwards",
                    lineHeight: "1.6",
                  }}
                >
                  {image.description}
                </p>

                <a
                  href={image.ctaLink}
                  className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-medium 
              transform hover:scale-105 transition-all duration-300 opacity-0 animate-fadeInUp
              hover:shadow-lg hover:shadow-purple-500/30 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900"
                  style={{
                    animationDelay: "1.1s",
                    animationFillMode: "forwards",
                    minWidth: "160px",
                  }}
                >
                  {image.ctaText}
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* نقاط التنقل (Dots) */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((img, index) => (
            <button
              key={img.id}
              onClick={() => {
                setCurrentImageIndex(index);
                document.querySelectorAll(".animate-fadeInUp").forEach((el) => {
                  el.style.animation = "none";
                  void el.offsetHeight;
                  el.style.animation = "";
                });
              }}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                index === currentImageIndex
                  ? "bg-white w-6 sm:w-8"
                  : "bg-white/50 hover:bg-white/75 w-2 sm:w-3"
              }`}
              aria-label={`انتقل إلى شريحة ${index + 1}`}
            />
          ))}
        </div>
      </div>
      {/* Categories Section */}
      <Category />
      
      <ProductCard ids="isFeatured" handleAddToCart={handleAddToCart}  />
      {/* <ProductCard ids="isOnSale" /> */}
      <ProductSlider />
      <Categories/>
      <ProductCard ids="isFeatured" />
      <ProductCard ids="isOnSale" />
      <ProductSlider />
      {/* Featured Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          تسوقي أقوى تشكيلة فساتين
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredDresses.map((dress) => (
            <div
              key={dress.id}
              className="group relative bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col"
            >
              {/* حاوية الصورة */}
              <div className="relative h-64 overflow-hidden">
                <Link
                  to={`/product/${dress.id}`}
                  className="flex flex-col h-full"
                >
                  <img
                    src={dress.image}
                    alt={dress.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* طبقة التدرج اللوني */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {/* سعر المنتج */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="text-gray-900 font-semibold">
                        {dress.price} ر.س
                      </span>
                    </div>
                  </div>
                </Link>
                {/* أزرار التحكم */}

                <div className="absolute right-3 top-1/2 -translate-y-1/2 transform opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col gap-2">
                  <button
                    onClick={() => handleAddToCart(dress)}
                    className="p-2 bg-white rounded-full shadow-md hover:bg-blue-500 hover:text-white transition-all duration-300 group/btn"
                    aria-label="إضافة إلى السلة"
                  >
                    <ShoppingBagIcon className="w-4 h-4" />
                    <span className="absolute right-full ml-2 bg-white text-gray-900 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 shadow-sm">
                      إضافة للسلة
                    </span>
                  </button>

                  <button
                    className="p-2 bg-white rounded-full shadow-md hover:bg-red-500 hover:text-white transition-all duration-300 group/btn"
                    aria-label="إضافة إلى المفضلة"
                  >
                    <HeartIcon className="w-4 h-4" />
                    <span className="absolute right-full ml-2 bg-white text-gray-900 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 shadow-sm">
                      المفضلة
                    </span>
                  </button>
                </div>
              </div>

              {/* محتوى البطاقة */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-1">
                  {dress.name}
                </h3>
                <div className="flex items-center justify-between mt-auto">
                  <button
                    className="bg-purple-600 hover:bg-purple-800 text-white cursor-pointer px-4 py-2 rounded-lg transition-colors duration-300 transform hover:scale-105"
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToCart(dress);
                    }}
                  >
                    أضف للسلة
                  </button>
                  <div className="flex items-center space-x-reverse space-x-1">
                    <span className="text-yellow-400">★★★★★</span>
                    <span className="text-gray-600 ml-2">(4.5)</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Add to Cart Modal */}
      <AddToCartModal isOpen={showModal} setIsOpen={setShowModal} />
    </div>
  );
};

export default Home;
