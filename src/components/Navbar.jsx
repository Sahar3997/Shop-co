import  { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";
import { SlBasket } from "react-icons/sl";
export default function Navbar() {
  const [selectedOption, setSelectedOption] = useState("Shop");

  return (
    <>
      <p className="bg-black text-white text-center">
        {" "}
        Sign up and get 20% off to your first order.
        <span className="sign underline">Sign Up Now</span>{" "}
      </p>
      <nav className="bg-white text-black px-14 py-3 flex items-center  w-full ">
        {/* logo */}
        <div className="flex items-center justify-start  w-full">
          {/* //logo */}
          <div className="space-x-1 w-[160px] h-[22px] text-[32px] font-[700] mb-2">
            <img src="/assets/SHOP.CO.png" alt="Logo" className="" />
          </div>

          <div className="flex items-center mx-4">
            {/* Select */}

            <select
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
              className="bg-white text-black border-gray-300 mb-2 w-[70px] py-0 m-0 h-8 rounded-md px-0"
            >
              <option>Shop</option>
              <option>Store</option>
              <option>Discount</option>
            </select>
            {/* nav bar items */}
            <div className="flex space-x-6 text-black mx-8">
              <p className="hover:text-gray-900 text-black">On Sale</p>
              <p className="hover:text-gray-900">New Arrivals</p>
              <p className="hover:text-gray-900">Brands</p>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="rounded-full w-[510px] bg-gray-200 px-3 py-1 pl-10 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              </div>
            </div>
          </div>
          {/* search */}
          <FiSearch className="absolute left-2 top-1.5 mb-1.5 text-gray-500" />
          {/* action */}
          <div className="flex justify-around items-center space-x-1 ">
            <SlBasket />
            <div className="w-6"></div>
            <FaRegUserCircle />
          </div>
        </div>
      </nav>
    </>
  );
}
