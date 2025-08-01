import { categories } from "./data";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "@splidejs/react-splide/css";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  EffectCoverflow,
  Autoplay,
  Pagination,
  Navigation,
} from "swiper/modules";
import { Link } from "react-router-dom";
function Category() {
  return (
    <div className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white/50 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            تصفحي حسب الاقسام
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            اختاري من بين مجموعتنا المتنوعة من الفساتين المصممة لتناسب كل ذوق
            ومناسبة
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-4">
            <div className="w-full h-full mx-auto opacity-30 blur-lg filter">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-3xl transform rotate-12 scale-110"></div>
            </div>
          </div>

          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            coverflowEffect={{
              rotate: 35,
              stretch: 200,
              depth: 250,
              modifier: 1,
              slideShadows: true,
            }}
            autoplay={{
              delay: 1500,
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
                <Link
                  to={`/category/${category.id}`}
                  className="block group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full"
                >
                  <div className="relative w-full h-full rounded-2xl overflow-hidden group transform transition-all duration-500 hover:scale-[1.02]">
                    <div className="absolute inset-0">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 mix-blend-multiply transition-opacity duration-300`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    </div>

                    <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
                      <div className="space-y-2 opacity-0 group-hover:opacity-100 transform -translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        <span className="inline-block px-4 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium">
                          {category.titleEn}
                        </span>
                      </div>

                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h3 className="text-3xl font-bold mb-3 text-white/90">
                          {category.title}
                        </h3>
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
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <style>{`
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
  );
}

export default Category