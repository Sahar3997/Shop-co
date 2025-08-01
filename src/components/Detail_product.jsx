import { useParams } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-creative";
import "swiper/css/pagination";
import "swiper/css/navigation";
import {
  EffectCreative,
  Autoplay,
  Pagination,
  Navigation,
} from "swiper/modules";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { featuredDresses } from "../pages/data";
// استيراد الصور
import mada from "../images/mada.png";
import play from "../images/play.png";
import Tamara from "../images/Tamara.jpg";
import Tabby from "../images/Tabby.png";
import { toast } from "react-hot-toast";

function Detail_product() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const mainSwiperRef = useRef(null);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const paymentLogos = [
    { src: mada, alt: "Mada" },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png",
      alt: "Mastercard",
    },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png",
      alt: "Visa",
    },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      alt: "Apple Pay",
    },
    { src: play, alt: "Google Pay" },
    { src: Tabby, alt: "Tabby" },
    { src: Tamara, alt: "Tamara" },
  ];

  const filteredProduct = featuredDresses.find((product) => product.id == id);

  if (!filteredProduct) {
    return (
      <div className="flex items-center justify-center h-screen">
        المنتج غير موجود
      </div>
    );
  }

  // تحديث الكمية
  const updateQuantity = (value) => {
    const newQuantity = quantity + value;
    if (newQuantity > 0 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  // تغيير الصورة عند النقر على الصورة المصغرة
  const handleThumbnailClick = (index) => {
    if (mainSwiperRef.current) {
      mainSwiperRef.current.swiper.slideTo(index);
    }
  };

  // إضافة إلى السلة
  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("يرجى اختيار المقاس قبل الإضافة للسلة");
      return;
    }
    if (!selectedColor) {
      toast.error("يرجى اختيار اللون قبل الإضافة للسلة");

      return;
    }

    const product = {
      ...filteredProduct
    };
    addToCart(product, quantity, {
      selectedColor,
      selectedSize,
    });

    console.log("تمت إضافة المنتج إلى السلة:", product);
    toast.success("تمت إضافة المنتج للسلة");

    // هنا يمكنك إضافة المنطق الخاص بإضافة المنتج إلى السلة
  };

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:py-8 py-6  ">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        {/* قسم الصور */}
        <div className="flex flex-col-reverse md:flex-row gap-4 ">
          {/* السلايدر الرئيسي */}
          <div className="w-full flex">
            <div className="ml-4 space-x-2 h-[500px]  overflow-y-scroll scrollbar-hide ">
              {filteredProduct.images.map((image, index) => (
                <img
                  key={index}
                  onClick={() => handleThumbnailClick(index)}
                  src={image.url}
                  className="w-16 h-16 bg-gray-200 rounded-lg cursor-pointer hover:scale-110 transition-transform mb-3 duration-300 shadow-md"
                  alt={`Thumbnail ${index + 1}`}
                />
              ))}
            </div>
            <Swiper
              ref={mainSwiperRef}
              thumbs={{ swiper: thumbsSwiper }}
              className="h-auto md:h-auto w-full  rounded-lg shadow-md"
              pagination={{ clickable: true }}
              effect={"creative"}
              creativeEffect={{
                prev: {
                  translate: [0, 0, -400],
                },
                next: {
                  translate: ["100%", 0, 0],
                },
              }}
              grabCursor={true}
              autoplay={{
                delay: 1500,
                disableOnInteraction: false,
              }}
              modules={[EffectCreative, Autoplay, Pagination, Navigation]}
            >
              {filteredProduct.images.map((image, index) => (
                <SwiperSlide key={index}>
                  <div className="relative w-full h-full bg-red-500">
                    <img
                      src={image.url}
                      alt={`${filteredProduct.name} - ${index + 1}`}
                      className=" absolute  w-full h-full ob object-cover"
                    />
                    {/* {filteredProduct.discountPrice && (
                      <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        خصم{" "}
                        {Math.round(
                          (1 -
                            filteredProduct.discountPrice /
                              filteredProduct.price) *
                            100
                        )}
                        %
                      </div>
                    )} */}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* قسم التفاصيل */}
        <div className="flex flex-col space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              {filteredProduct.name}
            </h1>
            <div className="flex items-center mt-2">
              {filteredProduct.isOnSale ? (
                <>
                  <span className="text-2xl font-bold text-red-600">
                    {filteredProduct.salePrice} ر.س
                  </span>
                  <span className="text-lg text-gray-500 line-through mr-2">
                    {filteredProduct.price} ر.س
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold">
                  {filteredProduct.price} ر.س
                </span>
              )}
            </div>
          </div>

          <div className="prose max-w-none text-gray-600">
            <p>{filteredProduct.description}</p>
          </div>

          {/* تفاصيل المنتج */}
          {filteredProduct.details && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-2">تفاصيل المنتج:</h3>
              <ul className="list-disc list-inside space-y-1">
                {filteredProduct.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          )}

          {/* اختيار اللون */}
          <div className="pt-4 border-t border-gray-200">
            <p className="text-lg font-bold mb-3">اختر اللون:</p>
            <div className="flex flex-wrap gap-3">
              {filteredProduct.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-10 h-10 rounded-full shadow-md transition-all duration-200 flex items-center justify-center
                    ${
                      selectedColor === color.name
                        ? "ring-2 ring-offset-2 ring-blue-500 scale-110"
                        : "hover:scale-105"
                    }
                    ${color.stock === 0 ? "opacity-50 cursor-not-allowed" : ""}
                  `}
                  style={{ backgroundColor: color.code }}
                  title={color.name}
                  disabled={color.stock === 0}
                >
                  {color.stock === 0 && (
                    <span className="w-6 h-px bg-red-500 absolute rotate-45"></span>
                  )}
                </button>
              ))}
            </div>
            {selectedColor && (
              <p className="mt-2 text-sm text-gray-600">
                اللون المختار: {selectedColor}
              </p>
            )}
          </div>

          {/* اختيار المقاس */}
          <div className="pt-4 border-t border-gray-200">
            <p className="text-lg font-bold mb-3">اختر المقاس:</p>
            <div className="flex flex-wrap gap-2">
              {filteredProduct.sizes.map((size) => (
                <button
                  key={size.name}
                  onClick={() => size.stock > 0 && setSelectedSize(size.name)}
                  className={`px-4 py-2 rounded-md border-2 text-sm md:text-base
                    ${
                      selectedSize === size.name
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-300"
                    }
                    ${
                      size.stock === 0
                        ? "line-through opacity-50 cursor-not-allowed"
                        : "hover:border-gray-400"
                    }
                  `}
                  disabled={size.stock === 0}
                  title={
                    size.stock === 0 ? "غير متوفر" : `متوفر: ${size.stock}`
                  }
                >
                  {size.name}
                  {size.stock > 0 && (
                    <span className="text-xs text-gray-500 block">
                      ({size.stock} متبقي)
                    </span>
                  )}
                </button>
              ))}
            </div>
            {selectedSize && (
              <p className="mt-2 text-sm text-gray-600">
                المقاس المختار: {selectedSize}
              </p>
            )}
          </div>

          {/* الكمية */}
          <div className="pt-4 border-t border-gray-200">
            <p className="text-lg font-bold mb-3">الكمية:</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => updateQuantity(-1)}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition-colors text-gray-600"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-2 text-center font-medium w-12">
                  {quantity}
                </span>
                <button
                  onClick={() => updateQuantity(1)}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition-colors text-gray-600"
                  disabled={quantity >= 10}
                >
                  +
                </button>
              </div>
              <span className="text-sm text-gray-500">(الحد الأقصى 10)</span>
            </div>
          </div>

          {/* طرق الدفع */}
          <div className="bg-gray-100 py-4 px-4 rounded-xl mt-4">
            <p className="text-sm text-gray-600 mb-3">طرق الدفع المتاحة:</p>
            <div className="flex flex-wrap justify-center gap-4 items-center">
              {paymentLogos.map((logo, index) => (
                <img
                  key={index}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-6 md:h-8 object-contain opacity-80 hover:opacity-100 transition-opacity"
                  loading="lazy"
                />
              ))}
            </div>
          </div>

          {/* أزرار الشراء */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-red-600 shadow-md transition-colors duration-300  hover:shadow-lg hover:shadow-purple-500/30 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              أضف إلى السلة
            </button>
            <Link
              to="/cart"
              className="flex-1 text-center bg-gray-100 text-gray-800 justify-center font-semibold py-3 px-6 rounded-lg hover:bg-gray-200 border border-gray-300 shadow-md transition-colors duration-300"
            >
              تابع الشراء
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Detail_product;
