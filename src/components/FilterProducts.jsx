import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { MinusIcon, PlusIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';
import { Transition } from '@headlessui/react';

const FilterProducts = ({ products, setFilteredProducts }) => {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    size: [],
    color: [],
    priceRange: [0, 5000],
    category: [],
  });

  const categories = [
    "فساتين سهرة",
    "فساتين زفاف",
    "فساتين سهرة قصيرة",
    "فساتين عمل",
    "فساتين تخرج",
  ];

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const colors = [
    { name: "أسود", hex: "#171717" },
    { name: "أبيض", hex: "#ffffff" },
    { name: "أحمر", hex: "#dc2626" },
    { name: "أزرق", hex: "#2563eb" },
    { name: "أخضر", hex: "#16a34a" },
    { name: "زهري", hex: "#ec4899" },
    { name: "ذهبي", hex: "#b45309" },
  ];

  const toggleFilter = (type, value) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(item => item !== value)
        : [...prev[type], value]
    }));
  };

  const FilterSection = ({ title, children }) => (
    <div className="border-b border-gray-200 py-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );

  // Apply filters
  useEffect(() => {
    let result = [...products];

    // Filter by category
    if (filters.category.length > 0) {
      result = result.filter(product => filters.category.includes(product.category));
    }

    // Filter by size
    if (filters.size.length > 0) {
      result = result.filter(product => 
        product.sizes.some(size => filters.size.includes(size))
      );
    }

    // Filter by color
    if (filters.color.length > 0) {
      result = result.filter(product => 
        product.colors.some(color => filters.color.includes(color))
      );
    }

    // Filter by price range
    result = result.filter(product => {
      const price = parseFloat(product.price.replace(/[^\d.]/g, ''));
      return price >= filters.priceRange[0] && price <= filters.priceRange[1];
    });

    setFilteredProducts(result);
  }, [filters, products]);

  return (
    <div className="  divide-gray-200 p-4">
      {/* Mobile filter dialog */}
      <button
        type="button"
        className="fixed bottom-4 right-4 z-40 lg:hidden inline-flex items-center gap-x-2 rounded-full bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-purple-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
        onClick={() => setIsMobileFilterOpen(true)}
      >
        <AdjustmentsHorizontalIcon className="h-5 w-5" />
        تصفية
      </button>

      <Transition
        show={isMobileFilterOpen}
        enter="transition-opacity duration-200"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
        className="relative z-40 lg:hidden"
      >
        <div className="fixed inset-0 bg-black bg-opacity-25" />
        <div className="fixed inset-0 z-40 flex">
          <div className="relative mr-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white py-4 pb-6 shadow-xl">
            <div className="flex items-center justify-between px-4">
              <h2 className="text-lg font-medium text-gray-900">
                تصفية المنتجات
              </h2>
              <button
                type="button"
                className="text-gray-400 hover:text-gray-500"
                onClick={() => setIsMobileFilterOpen(false)}
              >
                <span className="sr-only">إغلاق القائمة</span>
                <MinusIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            {/* Mobile Filters */}
            <div className="mt-4 px-4">
              <FilterSection title="الفئات">
                {categories.map((category) => (
                  <div key={category} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.category.includes(category)}
                      onChange={() => toggleFilter("category", category)}
                      className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />
                    <label className="mr-3 text-sm text-gray-600">
                      {category}
                    </label>
                  </div>
                ))}
              </FilterSection>

              <FilterSection title="المقاسات">
                <div className="grid grid-cols-3 gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleFilter("size", size)}
                      className={`flex items-center justify-center rounded-md border py-2 text-sm font-medium ${
                        filters.size.includes(size)
                          ? "border-purple-600 bg-purple-600 text-white"
                          : "border-gray-200 text-gray-900 hover:bg-gray-50"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </FilterSection>

              <FilterSection title="الألوان">
                <div className="grid grid-cols-4 gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => toggleFilter("color", color.name)}
                      className={`group relative h-8 w-8 rounded-full border ${
                        filters.color.includes(color.name)
                          ? "border-gray-900 ring-2 ring-purple-600"
                          : "border-gray-200"
                      }`}
                      style={{ backgroundColor: color.hex }}
                    >
                      <span className="sr-only">{color.name}</span>
                    </button>
                  ))}
                </div>
              </FilterSection>

              <FilterSection title="نطاق السعر">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <input
                      type="number"
                      value={filters.priceRange[0]}
                      onChange={(e) =>
                        setFilters((prev) => ({
                          ...prev,
                          priceRange: [
                            Number(e.target.value),
                            prev.priceRange[1],
                          ],
                        }))
                      }
                      className="w-24 rounded-md border-gray-300 text-sm"
                      placeholder="من"
                    />
                    <span className="text-gray-500">-</span>
                    <input
                      type="number"
                      value={filters.priceRange[1]}
                      onChange={(e) =>
                        setFilters((prev) => ({
                          ...prev,
                          priceRange: [
                            prev.priceRange[0],
                            Number(e.target.value),
                          ],
                        }))
                      }
                      className="w-24 rounded-md border-gray-300 text-sm"
                      placeholder="إلى"
                    />
                  </div>
                </div>
              </FilterSection>
            </div>
          </div>
        </div>
      </Transition>

      {/* Desktop filter section */}
      <div className="hidden lg:block     ">
        <div className="sticky top-24">
          <h2 className="sr-only">تصفية المنتجات</h2>

          <div className="">
            <FilterSection title="الفئات">
              {categories.map((category) => (
                <div key={category} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.category.includes(category)}
                    onChange={() => toggleFilter("category", category)}
                    className="h-4 w-4 rounded  border-gray-300 text-purple-600 focus:ring-purple-500"
                  />
                  <label className="mr-3 text-sm text-gray-600">
                    {category}
                  </label>
                </div>
              ))}
            </FilterSection>

            <FilterSection title="المقاسات">
              <div className="grid grid-cols-3 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => toggleFilter("size", size)}
                    className={`flex items-center justify-center w-10 h-8 rounded-md border  text-sm font-medium ${
                      filters.size.includes(size)
                        ? "border-purple-600 bg-purple-600 text-white"
                        : "border-gray-200 text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </FilterSection>

            <FilterSection title="الألوان">
              <div className="grid grid-cols-4 gap-3">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => toggleFilter("color", color.name)}
                    className={`group relative h-8 w-8 rounded-full border ${
                      filters.color.includes(color.name)
                        ? "border-gray-900 ring-2 ring-purple-600"
                        : "border-gray-200"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  >
                    <span className="sr-only">{color.name}</span>
                  </button>
                ))}
              </div>
            </FilterSection>

            <FilterSection title="نطاق السعر">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <input
                    type="number"
                    value={filters.priceRange[0]}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        priceRange: [
                          Number(e.target.value),
                          prev.priceRange[1],
                        ],
                      }))
                    }
                    className="w-24 rounded-md border-gray-300 text-sm"
                    placeholder="من"
                  />
                  <span className="text-gray-500">-</span>
                  <input
                    type="number"
                    value={filters.priceRange[1]}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        priceRange: [
                          prev.priceRange[0],
                          Number(e.target.value),
                        ],
                      }))
                    }
                    className="w-24 rounded-md border-gray-300 text-sm"
                    placeholder="إلى"
                  />
                </div>
              </div>
            </FilterSection>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterProducts;
