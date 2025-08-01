import { Link, useParams } from "react-router-dom";
import { featuredDresses, categories } from "../pages/data";
import {
  ShoppingBagIcon,
  HeartIcon,
  StarIcon,
} from "@heroicons/react/24/outline";
<<<<<<< HEAD
// import { useCart } from "../context/CartContext";
import { useEffect } from "react";
import { motion } from "framer-motion";

function ProductCard({ ids ,handleAddToCart}) {
  const { id } = useParams();
  // const { addToCart } = useCart();
=======
import { useCart } from "../context/CartContext";
import { useEffect } from "react";
import { motion } from "framer-motion";

function ProductCard({ ids }) {
  const { id } = useParams();
  const { addToCart } = useCart();
>>>>>>> d3011dfe6c84eb9e94799cae78f0ff573a65a57f

  const isFeaturedPage = id || ids === "isFeatured";
  const isOnSalePage = id || ids === "isOnSale";

  const filteredCategory = categories.find(
    (category) => category.id === parseInt(id)
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // فلترة المنتجات
  const filteredDresses = isFeaturedPage
    ? featuredDresses.filter((dress) => dress.isFeatured)
    : isOnSalePage
    ? featuredDresses.filter((dress) => dress.isOnSale)
    : featuredDresses.filter((dress) => dress.category === parseInt(id));

  // const handleAddToCart = (product) => {
  //   addToCart(product, 1);
  // };

  if (filteredDresses.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          لا توجد منتجات في هذا القسم
        </h2>
        <p className="text-gray-600 mb-8">
          يمكنك تصفح الأقسام الأخرى لمشاهدة المزيد من المنتجات
        </p>
      </div>
    );
  }

  // دالة مساعدة لعرض النجوم
  const renderRatingStars = (rating) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <StarIcon
          key={i}
          className={`w-4 h-4 ${
            i < Math.floor(rating)
              ? "text-yellow-400 fill-current"
              : "text-gray-300"
          }`}
        />
      ));
  };

  // دالة مساعدة لعرض السعر
  const renderPrice = (product) => {
    if (product.isOnSale) {
      return (
        <div className="flex flex-col items-end">
          <span className="text-gray-500 text-xs line-through">
            {product.price} ر.س
          </span>
          <span className="text-red-500 font-bold text-sm">
            {product.salePrice} ر.س
          </span>
        </div>
      );
    }
    return (
      <span className="text-gray-900 font-semibold text-sm">
        {product.price} ر.س
      </span>
    );
  };

  // دالة مساعدة لعرض علامة المنتج
  const renderProductBadge = (product) => {
    if (product.isOnSale) {
      return (
        <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          عرض خاص
        </div>
      );
    }
    if (product.isNew) {
      return (
        <div className="absolute top-4 right-4 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          جديد
        </div>
      );
    }
    if (product.ispopular) {
      return (
        <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          شائع
        </div>
      );
    }
    return null;
  };

  return (
    <div className="container mx-auto px-4 py-16" dir="rtl">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        {isFeaturedPage
          ? "المنتجات المميزة"
          : isOnSalePage
          ? "العروض المخفضة"
          : `فساتين ${filteredCategory?.name || ""}`}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDresses.map((dress, index) => (
          <motion.div
            key={dress.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="group relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            {/* صورة المنتج */}
            <div className="relative h-64 overflow-hidden">
              <Link to={`/product/${dress.id}`} className="block h-full">
                <img
                  src={dress.image}
                  alt={dress.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {/* طبقة التدرج اللوني */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* السعر */}
                <div className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded-full shadow-sm">
                  {renderPrice(dress)}
                </div>

                {/* علامة المنتج */}
                {renderProductBadge(dress)}
              </Link>

              {/* أزرار الإجراءات */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 transform opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col gap-2">
                <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToCart(dress);
                    }}                  className="p-2 bg-white rounded-full shadow-md hover:bg-blue-500 hover:text-white transition-all duration-300 group/btn"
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
            <div className="p-4">
              <Link to={`/product/${dress.id}`}>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-blue-600 transition-colors duration-300 truncate">
                  {dress.name}
                </h3>
              </Link>

              <div className="flex items-center justify-between mt-3">
                <button
                    onClick={() => handleAddToCart(dress)}
                  className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1.5 rounded transition-colors duration-300"
                >
                  أضف إلى السلة
                </button>

                <div className="flex items-center">
                  {renderRatingStars(dress.rating)}
                  {dress.reviews && (
                    <span className="text-xs text-gray-500 mr-1">
                      ({dress.reviews})
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default ProductCard;
