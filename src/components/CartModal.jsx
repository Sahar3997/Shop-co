import { Fragment ,useEffect,useState} from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useCart } from '../context/CartContext';

const CartModal = ({ isOpen, setIsOpen,Link}) => {
  const { cart, isLoading, removeFromCart, updateQuantity, cartTotal } =
    useCart();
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

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={setIsOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 left-0 flex max-w-full">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500"
                enterFrom="-translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500"
                leaveFrom="translate-x-0"
                leaveTo="-translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                    <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                      <div className="flex items-start justify-between">
                        <Dialog.Title className="text-lg font-medium text-gray-900">
                          سلة التسوق
                        </Dialog.Title>
                        <div className="ml-3 flex h-7 items-center">
                          <button
                            type="button"
                            className="relative -m-2 p-2 text-gray-400 hover:text-gray-500"
                            onClick={() => setIsOpen(false)}
                          >
                            <span className="absolute -inset-0.5" />
                            <span className="sr-only">Close panel</span>
                            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-8">
                        {cart.length === 0 ? (
                          <div className="text-center py-12">
                            <h3 className="mt-2 text-sm font-medium text-gray-900">
                              سلة التسوق فارغة
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                              ابدئي التسوق الآن لإضافة منتجات إلى سلتك
                            </p>
                            <div className="mt-6">
                              <Link
                                to="/products"
                                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                                onClick={() => setIsOpen(false)}
                              >
                                تصفح المنتجات
                              </Link>
                            </div>
                          </div>
                        ) : (
                          <div className="flow-root">
                            <ul
                              role="list"
                              className="-my-6 divide-y divide-gray-200"
                            >
                              {cart.map((item) => (
                                <li key={item.id} className="flex py-6">
                                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                                    <img
                                      src={item.product.image}
                                      alt={item.product.name}
                                      className="h-full w-full object-cover object-center"
                                    />
                                  </div>

                                  <div className="ml-4 flex flex-1 flex-col">
                                    <div>
                                      <div className="flex justify-between text-base font-medium text-gray-900">
                                        <h3 className="text-right">
                                          {item.product.name}
                                        </h3>
                                        <p className="ml-4">
                                          {item.product.price} ريال
                                        </p>
                                      </div>
                                      <div className="mt-1 flex flex-wrap gap-2 text-sm text-gray-500">
                                        <div className="flex items-center">
                                          <span className="ml-1">المقاس:</span>
                                          <p>{item.size}</p>
                                          {/* <select
                                            value={item.size}
                                            onChange={(e) =>
                                              updateQuantity(
                                                item.product.id,
                                                item.product.quantity,
                                                e.target.value,
                                                item.color
                                              )
                                            }
                                            className="ml-2 rounded border-gray-300 text-sm"
                                          >
                                            {item.availableSizes.map((size) => (
                                              <option key={size} value={size}>
                                                {size}
                                              </option>
                                            ))}
                                          </select> */}
                                        </div>
                                        {/* <div className="flex items-center">
                                          <span className="ml-1">اللون:</span>
                                          <div className="flex gap-1 mr-1">
                                            {item.availableColors.map(
                                              (color) => (
                                                <button
                                                  key={color.name}
                                                  className={`w-6 h-6 rounded-full border-2 ${
                                                    item.color === color.name
                                                      ? "border-gray-600"
                                                      : "border-transparent"
                                                  }`}
                                                  style={{
                                                    backgroundColor: color.hex,
                                                  }}
                                                  onClick={() =>
                                                    updateQuantity(
                                                      item.id,
                                                      item.quantity,
                                                      item.size,
                                                      color.name
                                                    )
                                                  }
                                                  title={color.name}
                                                />
                                              )
                                            )}
                                          </div>
                                        </div> */}
                                      </div>
                                    </div>
                                    <div className="flex flex-1 items-end justify-between text-sm">
                                      <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                        <button
                                          className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 hover:bg-purple-200 flex items-center justify-center transition-colors duration-200"
                                          onClick={() =>
                                            updateQuantity(
                                              item.product?.id,
                                              item.quantity -1
                                            )
                                          }
                                        >
                                          -
                                        </button>
                                        <span className="text-gray-900 font-medium">
                                          {item.quantity}
                                        </span>
                                        <button
                                          className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 hover:bg-purple-200 flex items-center justify-center transition-colors duration-200"
                                          onClick={() =>
                                            updateQuantity(
                                              item.product?.id,
                                              item.quantity + 1
                                            )
                                          }
                                        >
                                          +
                                        </button>
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() => removeFromCart(item.product.id)}
                                        className="font-medium text-red-600 hover:text-red-500 transition-colors duration-200"
                                      >
                                        <TrashIcon className="h-5 w-5" />
                                      </button>
                                    </div>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {cart.length > 0 && (
                      <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
                        <div className="flex justify-between text-base font-medium text-gray-900">
                          <p>المجموع</p>
                          {/* <p>{cartTotal()} ريال</p> */}
                        </div>
                        <p className="mt-0.5 text-sm text-gray-500">
                          الشحن والضرائب تحسب عند الدفع
                        </p>
                        <div className="mt-6 space-y-3">
                          <Link
                            to="/cart"
                            className="flex items-center justify-center rounded-md border border-transparent bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
                            onClick={() => setIsOpen(false)}
                          >
                            إتمام الشراء
                          </Link>
                          <button
                            type="button"
                            className="flex w-full items-center justify-center rounded-md border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-all duration-200"
                            onClick={() => setIsOpen(false)}
                          >
                            متابعة التسوق
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
};

export default CartModal;
