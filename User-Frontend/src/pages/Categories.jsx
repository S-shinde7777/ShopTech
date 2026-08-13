
import React from "react";
import {
  FiArrowUpRight,
  FiShoppingBag,
  FiWatch,
  FiSmartphone,
  FiHeadphones,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "Men's Fashion",
    items: "250+ Products",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
  },
  {
    title: "Women's Fashion",
    items: "320+ Products",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800",
  },
  {
    title: "Shoes",
    items: "180+ Products",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
  },
  {
    title: "Accessories",
    items: "140+ Products",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800",
  },
];

const smallCategories = [
  {
    name: "Bags",
    icon: <FiShoppingBag size={30} />,
  },
  {
    name: "Watches",
    icon: <FiWatch size={30} />,
  },
  {
    name: "Electronics",
    icon: <FiSmartphone size={30} />,
  },
  {
    name: "Headphones",
    icon: <FiHeadphones size={30} />,
  },
];

const Categories = () => {
  return (
    <section className="py-20 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">

          <span className="text-indigo-600 font-semibold uppercase tracking-widest">
            Categories
          </span>

          <h2 className="text-4xl font-bold mt-3 text-gray-900">
            Shop By Category
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Explore our hand-picked collections designed to match every style,
            occasion and lifestyle.
          </p>

        </div>

        {/* Large Cards */}

        <div className="grid lg:grid-cols-2 gap-8">

          {categories.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-3xl overflow-hidden h-[320px] cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent"></div>

              <div className="absolute bottom-8 left-8">

                <p className="text-gray-200 text-sm">
                  {item.items}
                </p>

                <h3 className="text-3xl font-bold text-white mt-2">
                  {item.title}
                </h3>
<Link to='/shop'>
                <button className="mt-5 flex items-center gap-2 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-indigo-600 hover:text-white duration-300">
                  Shop Now
                  <FiArrowUpRight />
                </button>
</Link>

              </div>

            </div>
          ))}

        </div>

        {/* Small Categories */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">

          {smallCategories.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 duration-300 cursor-pointer text-center"
            >

              <div className="w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 flex justify-center items-center mx-auto">
                {item.icon}
              </div>

              <h4 className="mt-5 text-lg font-semibold">
                {item.name}
              </h4>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Categories;