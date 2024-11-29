import { useState, useEffect } from "react";
import { HeartIcon } from "@heroicons/react/16/solid";
import { EyeIcon, ShoppingBagIcon } from "@heroicons/react/24/outline";
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import '@splidejs/react-splide/css';

const Home = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const heroImages = [
    {
      url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3",
      title: "Elegant Collection",
      subtitle: "مجموعة أنيقة"
    },
    {
      url: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3",
      title: "Wedding Dresses",
      subtitle: "فساتين زفاف"
    },
    {
      url:        "https://images.unsplash.com/photo-1566174053879-31528523f8ae?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      title: "Evening Wear",
      subtitle: "فساتين سهرة"
    }
  ];

  const featuredDresses = [
    {
      id: 1,
      name: "Elegant Evening Gown",
      image:
        "https://images.unsplash.com/photo-1566174053879-31528523f8ae?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      price: "$299.99",
    },
    {
      id: 2,
      name: "Summer Floral Dress",
      image:
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      price: "$79.99",
    },
    {
      id: 3,
      name: "Cocktail Dress",
      image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      price: "$149.99",
    },
  ];

  const categories = [
    {
      id: 1,
      title: "فساتين سهرة",
      titleEn: "Evening Dresses",
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3",
      description: "تألقي في المناسبات الخاصة",
      count: "25+ موديل",
      color: "from-purple-600 to-pink-600"
    },
    {
      id: 2,
      title: "فساتين زفاف",
      titleEn: "Wedding Dresses",
      image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?ixlib=rb-4.0.3",
      description: "اختاري فستان أحلامك",
      count: "30+ موديل",
      color: "from-pink-600 to-rose-600"
    },
    {
      id: 3,
      title: "فساتين كاجوال",
      titleEn: "Casual Dresses",
      image: "https://images.unsplash.com/photo-1623609163859-ca93c959b5b9?ixlib=rb-4.0.3",
      description: "إطلالة عصرية لكل يوم",
      count: "40+ موديل",
      color: "from-violet-600 to-purple-600"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
   

      {/* Hero Section */}
      <div className="relative bg-gray-900 h-[90vh] overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-[10000ms] ease-out"
              style={{
                transform: index === currentImageIndex ? 'scale(1.1)' : 'scale(1)',
              }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-4 opacity-0 animate-fadeInUp"
                  style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
                <span className="block mb-2">{image.subtitle}</span>
                <span className="block text-3xl md:text-4xl text-gray-200">{image.title}</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 opacity-0 animate-fadeInUp"
                 style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}>
                اكتشفي مجموعتنا الحصرية من الفساتين المصممة لتناسب كل المناسبات
              </p>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full text-lg font-medium 
                               transform hover:scale-105 transition-all duration-300 opacity-0 animate-fadeInUp
                               hover:shadow-lg hover:shadow-purple-500/30"
                      style={{ animationDelay: "0.9s", animationFillMode: "forwards" }}>
                تسوقي الآن
              </button>
            </div>
          </div>
        ))}

        {/* Image Navigation Dots */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? "bg-white w-8" 
                  : "bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Featured Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">

          فساتين مميزة
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredDresses.map((dress) => (
            <div
              key={dress.id}
              className="group relative bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image Container */}
              <div className="relative h-[400px]">
                <img
                  src={dress.image}
                  alt={dress.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay with gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {/* Price tag */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-gray-900 font-semibold">{dress.price}</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 transform opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100 flex flex-col gap-3">
                  <button className="p-3 bg-white rounded-full shadow-xl hover:bg-blue-500 hover:text-white transition-all duration-300 group/btn">
                    <ShoppingBagIcon className="w-6 h-6" />
                    <span className="absolute right-full mr-2 bg-white text-gray-900 px-2 py-1 rounded text-sm opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200">Add to Cart</span>
                  </button>
                  <button className="p-3 bg-white rounded-full shadow-xl hover:bg-red-500 hover:text-white transition-all duration-300 group/btn">
                    <HeartIcon className="w-6 h-6" />
                    <span className="absolute right-full mr-2 bg-white text-gray-900 px-2 py-1 rounded text-sm opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200">Wishlist</span>
                  </button>
                  <button className="p-3 bg-white rounded-full shadow-xl hover:bg-green-500 hover:text-white transition-all duration-300 group/btn">
                    <EyeIcon className="w-6 h-6" />
                    <span className="absolute right-full mr-2 bg-white text-gray-900 px-2 py-1 rounded text-sm opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200">Quick View</span>
                  </button>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {dress.name}
                </h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">★★★★</span>
                    <span className="text-yellow-400">★</span>
                    <span className="text-gray-600 ml-2">(4.5)</span>
                  </div>
                  <button className="bg-purple-600 hover:bg-purple-800 text-white px-4 py-2 rounded-lg transition-colors duration-300 transform hover:scale-105">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white/50 backdrop-blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              تصفحي حسب الفئة
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              اختاري من بين مجموعتنا المتنوعة من الفساتين المصممة لتناسب كل ذوق ومناسبة
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4">
              <div className="w-full h-full mx-auto opacity-30 blur-lg filter">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-3xl transform rotate-12 scale-110"></div>
              </div>
            </div>

            <Swiper
              effect={'coverflow'}
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={'auto'}
              coverflowEffect={{
                rotate: 35,
                stretch: 200,
                depth: 250,
                modifier: 1,
                slideShadows: true,
              }}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              navigation={true}
              modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
              className="categories-swiper !overflow-visible"
            >
              {categories.map((category) => (
                <SwiperSlide key={category.id} className="!w-[400px] !h-[500px]">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden group transform transition-all duration-500 hover:scale-[1.02]">
                    <div className="absolute inset-0">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 mix-blend-multiply transition-opacity duration-300`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    </div>

                    <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
                      <div className="space-y-2 opacity-0 group-hover:opacity-100 transform -translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        <span className="inline-block px-4 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium">
                          {category.titleEn}
                        </span>
                      </div>
                      
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h3 className="text-3xl font-bold mb-3 text-white/90">{category.title}</h3>
                        <p className="text-lg text-white/80 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                          {category.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <span className="text-sm bg-white/20 backdrop-blur-md px-4 py-1 rounded-full">
                            {category.count}
                          </span>
                          <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-medium transform hover:scale-105 hover:shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100">
                            تسوق الآن
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <style >{`
            .categories-swiper {
              padding: 60px 0;
              margin: 0 -20px;
            }

            .swiper-slide {
              transition: all 0.3s ease;
              transform-style: preserve-3d;
            }

            .swiper-slide-active {
              transform: translateZ(50px);
            }

            .swiper-pagination {
              position: relative;
              margin-top: 40px;
            }
            .swiper-pagination-bullet {
              width: 10px;
              height: 10px;
              background: theme('colors.purple.500');
              opacity: 0.5;
              transition: all 0.3s;
            }

            .swiper-pagination-bullet-active {
              width: 20px;
              border-radius: 5px;
              background: linear-gradient(to right, theme('colors.purple.500'), theme('colors.pink.500'));
              opacity: 1;
            }

            .swiper-button-next,
            .swiper-button-prev {
              color: white;
              background: rgba(255, 255, 255, 0.2);
              width: 50px;
              height: 50px;
              border-radius: 50%;
              backdrop-filter: blur(8px);
              transition: all 0.3s;
            }

            .swiper-button-next:after,
            .swiper-button-prev:after {
              font-size: 24px;
              font-weight: bold;
            }

            .swiper-button-next:hover,
            .swiper-button-prev:hover {
              background: rgba(255, 255, 255, 0.3);
              transform: scale(1.1);
            }
          `}</style>
        </div>
      </div>
    </div>
  );
};

export default Home;

<style>{`
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fadeInUp {
    animation: fadeInUp 1s ease-out;
  }

  :root {
    --cursor-color: #EC4899;
  }
`}</style>
