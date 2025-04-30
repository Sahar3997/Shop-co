import { useState } from 'react';
import { HeartIcon, ShoppingBagIcon, StarIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCreative, Autoplay, Pagination, Navigation } from 'swiper/modules';
import { useCart } from '../context/CartContext';
import FilterProducts from '../components/FilterProducts';
import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { allProducts } from './data';
const Products = () => {
  const { addToCart } = useCart();


  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-purple-50" >
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Hero Section */}
        <div className="relative mb-16">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3/4 h-32 bg-gradient-to-r from-purple-100/50 via-pink-100/50 to-purple-100/50 blur-3xl" />
          </div>
          <div className="relative text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              منتجاتنا المميزة
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              اكتشفي مجموعتنا الحصرية من الفساتين المصممة لتناسب كل المناسبات
            </p>
          </div>
        </div>

        {/* Products and Filters Section */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Section */}
          <div className="lg:w-72 lg:shrink-0">
            <div className="sticky top-24 bg-white rounded-2xl shadow-lg border border-gray-100/50 backdrop-blur-xl backdrop-saturate-150">
              <FilterProducts products={allProducts} setFilteredProducts={setFilteredProducts} />
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 h-[500px] hover:border-purple-200"
                >
                  {/* top card img */}
                  <div className="relative pt-[80%]">
                    <div className="absolute inset-0">
                      <Swiper
                        effect={'creative'}
                        creativeEffect={{
                          prev: {
                            translate: [0, 0, -400],
                          },
                          next: {
                            translate: ['100%', 0, 0],
                          },
                        }}
                        grabCursor={true}
                        autoplay={{
                          delay: 3500,
                          disableOnInteraction: false,
                        }}
                        pagination={{
                          clickable: true,
                          dynamicBullets: true,
                        }}
                        // navigation={true}
                        modules={[EffectCreative, Autoplay, Pagination, Navigation]}
                        className="product-swiper h-full"
                      >
                        {product.images.map((image, index) => (
                          <SwiperSlide key={index}>
                            <div className="relative w-full h-full group-hover:scale-105 transition-transform duration-700">
                              <img
                                src={image}
                                alt={`${product.name} - صورة ${index + 1}`}
                                className="absolute inset-0 w-full h-full object-fill "
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>

                      <div className="absolute top-3 left-3 z-10">
                        {product.isNew && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            جديد
                          </span>
                        )}
                        {product.ispopular&&(
                             <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                               اكثر رواجًا
                           </span>
                        )}
                      </div>

                      <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/60 via-black/30 to-transparent">
                        <h3 className="text-white font-bold text-lg leading-tight mb-1 line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-white/80 text-sm line-clamp-1">{product.nameEn}</p>
                      </div>
                    </div>
                  </div>
                  {/* footer card */}
                  <div className="p-4 space-y-4">
                    {/* view poise */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium text-gray-600">{product.rating}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                          {product.price}
                        </span>
                        {product.oldPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            {product.oldPrice}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      {/* selected color */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">الألوان المتوفرة</span>
                          <span className="text-xs text-gray-500">{product.colors.length} ألوان</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {product.colors.map((color, index) => (
                            <button
                              key={index}
                              className="w-7 h-7 rounded-full border-2 border-white ring-1 ring-gray-200 hover:ring-2 hover:ring-purple-500 hover:-translate-y-0.5 transition-all duration-300 relative group/color shadow-sm"
                              style={{ backgroundColor: color }}
                            >
                              <span className="absolute bottom-full right-1/2 translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded-lg opacity-0 group-hover/color:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                                {color}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                     {/* selected size  */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">المقاسات المتوفرة</span>
                          <span className="text-xs text-gray-500">{product.sizes.length} مقاسات</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {product.sizes.map((size) => (
                            <button
                              key={size}
                              className="min-w-[2rem] h-7 px-2 flex items-center justify-center rounded-lg border text-xs font-medium text-gray-600 bg-white hover:bg-purple-50 hover:border-purple-500 hover:text-purple-500 hover:-translate-y-0.5 transition-all duration-300"
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button  
                      onClick={() => addToCart({
                        ...product,
                        size: product.sizes[0],
                        color: product.colors[0]
                      })}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2.5 px-4 rounded-xl text-sm font-medium hover:from-purple-700 hover:to-pink-700 transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl group/cart overflow-hidden relative"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        <ShoppingBagIcon className="h-4 w-4 cursor-pointer transform group-hover/cart:scale-110 transition-transform duration-300" />
                        <span>أضف إلى السلة</span>
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover/cart:opacity-100 transition-opacity duration-300" />
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
