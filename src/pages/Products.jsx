import { useState } from 'react';
import { HeartIcon, ShoppingBagIcon, StarIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Products = () => {
  const [favorites, setFavorites] = useState(new Set());

  const products = [
    {
      id: 1,
      name: "فستان سهرة أنيق",
      nameEn: "Elegant Evening Dress",
      price: "1,299 ريال",
      rating: 4.8,
      images: [
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1623609163859-ca93c959b5b9?ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?ixlib=rb-4.0.3"
      ],
      colors: ["#9333EA", "#EC4899", "#2563EB"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 2,
      name: "فستان زفاف كلاسيكي",
      nameEn: "Classic Wedding Dress",
      price: "3,499 ريال",
      rating: 5.0,
      images: [
        "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1623609163859-ca93c959b5b9?ixlib=rb-4.0.3"
      ],
      colors: ["#FFFFFF", "#FDF2F8", "#FFF1F2"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 3,
      name: "فستان كاجوال عصري",
      nameEn: "Modern Casual Dress",
      price: "799 ريال",
      rating: 4.5,
      images: [
        "https://images.unsplash.com/photo-1623609163859-ca93c959b5b9?ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?ixlib=rb-4.0.3"
      ],
      colors: ["#059669", "#7C3AED", "#DB2777"],
      sizes: ["S", "M", "L", "XL"]
    }
  ];

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            منتجاتنا المميزة
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            اكتشفي مجموعتنا الحصرية من الفساتين المصممة لتناسب كل المناسبات
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="aspect-w-3 aspect-h-4 relative">
                <Swiper
                  effect={'fade'}
                  grabCursor={true}
                  autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                  }}
                  pagination={{
                    clickable: true,
                    dynamicBullets: true,
                  }}
                  navigation={true}
                  modules={[EffectFade, Autoplay, Pagination, Navigation]}
                  className="product-swiper h-full"
                >
                  {product.images.map((image, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={image}
                        alt={`${product.name} - صورة ${index + 1}`}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>

                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300"
                >
                  {favorites.has(product.id) ? (
                    <HeartSolidIcon className="h-6 w-6 text-pink-500" />
                  ) : (
                    <HeartIcon className="h-6 w-6 text-gray-600" />
                  )}
                </button>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-500">{product.nameEn}</p>
                </div>

                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    <StarIcon className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-600">{product.rating}</span>
                  </div>
                  <span className="mx-2 text-gray-300">•</span>
                  <span className="text-lg font-bold text-purple-600">{product.price}</span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="text-sm text-gray-600">الألوان:</span>
                    <div className="flex space-x-1 rtl:space-x-reverse">
                      {product.colors.map((color, index) => (
                        <button
                          key={index}
                          className="w-6 h-6 rounded-full border-2 border-white ring-2 ring-transparent hover:ring-gray-300 transition-all duration-300"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="text-sm text-gray-600">المقاسات:</span>
                    <div className="flex space-x-1 rtl:space-x-reverse">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          className="w-8 h-8 flex items-center justify-center rounded-full border-2 border-gray-200 text-sm font-medium text-gray-600 hover:border-purple-500 hover:text-purple-500 transition-all duration-300"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button className="mt-6 w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center space-x-2 rtl:space-x-reverse">
                  <ShoppingBagIcon className="h-5 w-5" />
                  <span>أضف إلى السلة</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

 
    </div>
  );
};

export default Products;
