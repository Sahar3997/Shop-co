import { useState, useEffect } from "react";
import { TrashIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  // const [cartItems, setCartItems] = useState([
  //   {
  //     id: 1,
  //     name: "فستان سهرة أنيق",
  //     price: 79.99,
  //     quantity: 1,
  //     image:
  //       "https://images.unsplash.com/photo-1566174053879-31528523f8ae?ixlib=rb-4.0.3",
  //     size: "M",
  //     availableSizes: ["XS", "S", "M", "L", "XL"],
  //     color: "أزرق داكن",
  //     availableColors: [
  //       { name: "أزرق داكن", hex: "#1e3a8a" },
  //       { name: "أحمر", hex: "#dc2626" },
  //       { name: "أسود", hex: "#171717" },
  //       { name: "ذهبي", hex: "#b45309" },
  //     ],
  //   },
  //   {
  //     id: 2,
  //     name: "فستان صيفي مزهر",
  //     price: 59.99,
  //     quantity: 2,
  //     image:
  //       "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3",
  //     size: "S",
  //     availableSizes: ["XS", "S", "M", "L"],
  //     color: "زهري مزهر",
  //     availableColors: [
  //       { name: "زهري مزهر", hex: "#ec4899" },
  //       { name: "أخضر فاتح", hex: "#22c55e" },
  //       { name: "أزرق سماوي", hex: "#0ea5e9" },
  //       { name: "بنفسجي", hex: "#7c3aed" },
  //     ],
  //   },
  // ]);
  const {
    cart,
    isLoading,
    removeFromCart,
    cartDiscount,
    totalItemsCount,
    updateQuantity,
    cartTotal,
  } = useCart();
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      // أي عمليات قد تسبب أخطاء
    } catch (err) {
      setError(err.message);
    }
  }, []);

  if (isLoading) return <div>جاري تحميل السلة...</div>;
  if (error) return <div>حدث خطأ: {error}</div>;

  // const updateQuantity = (id, change) => {
  //   setCartItems((items) =>
  //     items.map((item) =>
  //       item.id === id
  //         ? { ...item, quantity: Math.max(1, item.quantity + change) }
  //         : item
  //     )
  //   );
  // };

  // const updateSize = (id, newSize) => {
  //   setCartItems((items) =>
  //     items.map((item) => (item.id === id ? { ...item, size: newSize } : item))
  //   );
  // };

  // const updateColor = (id, newColor) => {
  //   setCartItems((items) =>
  //     items.map((item) =>
  //       item.id === id ? { ...item, color: newColor } : item
  //     )
  //   );
  // };

  // const removeItem = (id) => {
  //   setCartItems((items) => items.filter((item) => item.id !== id));
  // };

  // const subtotal = cartItems.reduce(
  //   (sum, item) => sum + item.price * item.quantity,
  //   0
  // );
  const shipping = 10;
  const total = cartTotal + shipping;

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12"
      dir="rtl"
    >
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          عربة التسوق
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            {cart.length === 0 ? (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                <img
                  src="https://illustrations.popsy.co/gray/shopping-cart.svg"
                  alt="عربة فارغة"
                  className="w-64 h-64 mx-auto mb-6"
                />
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  عربتك فارغة
                </h2>
                <p className="text-gray-600 mb-6">
                  يبدو أنك لم تضف أي شيء إلى عربة التسوق بعد.
                </p>
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                  متابعة التسوق
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="p-6 flex flex-col sm:flex-row items-center gap-6">
                      <div className="w-full lg:w-32 lg:h-32  h-[400px]  rounded-xl overflow-hidden shadow-md">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      <div className="flex-1 space-y-4">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {item.product.name}
                        </h3>

                        <div className="flex flex-wrap gap-6 items-center">
                          <div className="flex items-center gap-3">
                            <span className="text-gray-800 font-medium">
                              المقاس: {item.options?.selectedSize}
                            </span>
                            <span className="text-gray-800 font-medium">
                              اللون: {item.options?.selectedColor}
                            </span>
                            {/* <select
                              value={item.product.size}
                              onChange={(e) =>
                                updateSize(item.product.id, e.target.value)
                              }
                              className="border rounded-lg px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none shadow-md hover:border-blue-400 transition-colors duration-200"
                              style={{
                                background:
                                  "linear-gradient(to right, #f0f4f8, #ffffff)", // خلفية متدرجة للسيلكت
                                color: "#333", // لون النص الافتراضي
                              }}
                            >
                              {item.product.sizes.map((size) => (
                                <option
                                  key={size}
                                  value={size}
                                  style={{
                                    backgroundColor:
                                      size === item.size
                                        ? "#e0f7fa"
                                        : "#ffffff", // لون الخلفية للعنصر المحدد
                                    color:
                                      size === item.size ? "#00796b" : "#333", // لون النص للعنصر المحدد
                                  }}
                                >
                                  {size}
                                </option>
                              ))}
                            </select> */}
                          </div>
                          {/* 
                          <div className="flex items-center gap-3">
                            <span className="text-gray-600">اللون:</span>
                            <div className="flex gap-2">
                              {item.product.colors.map((colorOption) => (
                                <button
                                  key={colorOption}
                                  onClick={() =>
                                    updateColor(item.product.id, colorOption)
                                  }
                                  className={`w-8 h-8 rounded-full shadow-md transform transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                                    item.product.color === colorOption
                                      ? "ring-2 ring-blue-500 ring-offset-2"
                                      : ""
                                  }`}
                                  style={{ backgroundColor: colorOption }}
                                  title={colorOption}
                                />
                              ))}
                            </div>
                          </div> */}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1
                                )
                              }
                              className="p-1.5 rounded-md hover:bg-gray-200 transition-colors text-gray-600"
                            >
                              <MinusIcon className="w-5 h-5" />
                            </button>
                            <span className="w-8 text-center font-medium text-gray-900">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1
                                )
                              }
                              className="p-1.5 rounded-md hover:bg-gray-200 transition-colors text-gray-600"
                            >
                              <PlusIcon className="w-5 h-5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-6">
                            <span className="font-semibold text-lg text-gray-900">
                              <span className="font-semibold text-lg text-gray-900">
                                {(() => {
                                  try {
                                    const price =
                                      typeof item.product.price === "string"
                                        ? parseFloat(
                                            item.product.price.replace(
                                              /[^\d.-]/g,
                                              ""
                                            )
                                          )
                                        : item.product.price;

                                    if (isNaN(price)) {
                                      console.error(
                                        "السعر غير صالح:",
                                        item.product.price
                                      );
                                      return "0.00 ر.س";
                                    }

                                    return (
                                      (price * item.quantity).toLocaleString(
                                        "ar-SA",
                                        {
                                          minimumFractionDigits: 2,
                                          maximumFractionDigits: 2,
                                        }
                                      ) + " ر.س"
                                    );
                                  } catch (error) {
                                    console.error("خطأ في حساب السعر:", error);
                                    return "0.00 ر.س";
                                  }
                                })()}
                              </span>
                            </span>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              title="حذف من السلة"
                            >
                              <TrashIcon className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="lg:w-1/3">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  ملخص الطلب
                </h2>

                <div className="space-y-4">
                  <div className="flex justify-between text-gray-600">
                    <span>المجموع الفرعي</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>الشحن</span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                  <div className="h-px bg-gray-200"></div>
                  <div className="flex justify-between text-lg font-semibold text-gray-900">
                    <span>الإجمالي</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* زر الدفع */}
                <Link
                  to="/Payment"
                  className="mt-6 block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-medium hover:bg-blue-700 transition"
                >
                  متابعة الدفع
                </Link>

                {/* متابعة التسوق */}
                <Link
                  to="/"
                  className="mt-4 block w-full text-blue-600 text-center text-sm hover:text-blue-800 hover:underline transition"
                >
                  متابعة التسوق
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
