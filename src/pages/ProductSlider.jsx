import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Button from "@mui/material/Button";
import { styled } from "@mui/system";
import {
  ShoppingBagIcon,
  HeartIcon,
  StarIcon,
} from "@heroicons/react/24/outline";
import { featuredDresses } from "./data";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// أنماط مخصصة للأزرار مع دعم RTL
const StyledArrowButton = styled(Button)({
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  color: "#fff",
  fontWeight: "bold",
  backgroundColor: "rgba(0,0,0,0.5)",
  minWidth: "unset",
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  "&:hover": {
    backgroundColor: "rgba(0,0,0,0.8)",
  },
  zIndex: 10,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

function CustomNextArrow({ onClick }) {
  return (
    <StyledArrowButton onClick={onClick} style={{ left: "-20px" }}>
      &#10094; {/* سهم لليسار */}
    </StyledArrowButton>
  );
}

function CustomPrevArrow({ onClick }) {
  return (
    <StyledArrowButton onClick={onClick} style={{ right: "-20px" }}>
      &#10095; {/* سهم لليمين */}
    </StyledArrowButton>
  );
}

function ProductSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  // دالة لعرض النجوم
  const renderRatingStars = (rating) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <StarIcon
          key={i}
          className={`w-4 h-4  ${
            i < Math.floor(rating)
              ? "text-yellow-400 fill-current"
              : "text-gray-300"
          }`}
        />
      ));
  };

  // دالة لعرض السعر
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

  // دالة لعرض علامة المنتج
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
    <section className="w-full px-4 sm:px-6 lg:px-8 py-12 bg-gray-50" dir="rtl">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
        المنتجات المميزة
      </h2>

      <div className="max-w-7xl mx-auto">
        <Slider {...settings} dir="rtl">
          {featuredDresses.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group relative bg-white rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg mx-2"
              dir="rtl"
            >
              {/* صورة المنتج */}
              <div className="relative h-72 overflow-hidden">
                <Link to={`/product/${product.id}`} className="block h-full">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* طبقة التدرج اللوني */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* السعر */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                    {renderPrice(product)}
                  </div>

                  {/* علامة المنتج */}
                  {renderProductBadge(product)}
                </Link>

                {/* أزرار الإجراءات */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 transform opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col gap-3">
                  <button
                    className="p-2 bg-white rounded-full shadow-md hover:bg-blue-500 hover:text-white transition-all duration-300 group/btn"
                    aria-label="إضافة إلى السلة"
                  >
                    <ShoppingBagIcon className="w-5 h-5" />
                    <span className="absolute right-full ml-2 bg-white text-gray-900 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 shadow-sm">
                      إضافة للسلة
                    </span>
                  </button>

                  <button
                    className="p-2 bg-white rounded-full shadow-md hover:bg-red-500 hover:text-white transition-all duration-300 group/btn"
                    aria-label="إضافة إلى المفضلة"
                  >
                    <HeartIcon className="w-5 h-5" />
                    <span className="absolute right-full ml-2 bg-white text-gray-900 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 shadow-sm">
                      المفضلة
                    </span>
                  </button>
                </div>
              </div>

              {/* محتوى البطاقة */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 text-right group-hover:text-blue-600 transition-colors duration-300  truncate">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between mt-3">
                  <button className="bg-purple-600 hover:bg-purple-700 text-white text-sm px-3 py-1.5 rounded-lg transition-colors duration-300">
                    أضف إلى السلة
                  </button>

                  <div className="flex items-center mt-3 bg-red">
                    {renderRatingStars(product.rating)}
                    <span className="text-xs text-gray-500 mr-1">
                      ({product.reviews})
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default ProductSlider;
