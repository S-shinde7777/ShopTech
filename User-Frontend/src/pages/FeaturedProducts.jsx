import React from "react";
import { FiHeart, FiEye, FiShoppingCart, FiStar } from "react-icons/fi";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Nike Air Max",
    category: "Running Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    price: 2999,
    oldPrice: 4999,
    rating: 4.8,
    sale: "-40%",
  },
  {
    id: 2,
    name: "Leather Backpack",
    category: "Bags",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    price: 1999,
    oldPrice: 2999,
    rating: 4.9,
    sale: "-30%",
  },
  {
    id: 3,
    name: "Smart Watch",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    price: 4999,
    oldPrice: 6999,
    rating: 4.7,
    sale: "-25%",
  },
  {
    id: 4,
    name: "Wireless Headphones",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    price: 3499,
    oldPrice: 4999,
    rating: 4.8,
    sale: "-35%",
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}

        <div className="text-center mb-14">
          <span className="text-indigo-600 uppercase font-semibold tracking-widest">
            Featured Collection
          </span>

          <h2 className="text-4xl font-bold mt-3">Featured Products</h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Explore our best-selling premium products handpicked just for you.
          </p>
        </div>

        {/* Product Grid */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl duration-300"
            >
              {/* Image */}

              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-80 object-cover group-hover:scale-110 duration-500"
                />

                {/* Sale Badge */}

                <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {item.sale}
                </span>

                {/* Wishlist */}

                <button className="absolute top-4 right-4 bg-white w-11 h-11 rounded-full shadow flex items-center justify-center hover:bg-red-500 hover:text-white duration-300">
                  <FiHeart />
                </button>

                {/* Hover Icons */}

                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 duration-300 flex gap-3">
                  <button className="w-11 h-11 rounded-full bg-white shadow hover:bg-indigo-600 hover:text-white transition">
                    <FiEye className="mx-auto" />
                  </button>

                  <button className="w-11 h-11 rounded-full bg-indigo-600 text-white shadow hover:scale-110 transition">
                    <FiShoppingCart className="mx-auto" />
                  </button>
                </div>
              </div>

              {/* Content */}

              <div className="p-6">
                <p className="text-sm text-gray-500">{item.category}</p>

                <h3 className="font-bold text-xl mt-2">{item.name}</h3>

                {/* Rating */}

                <div className="flex items-center gap-2 mt-3">
                  <div className="flex text-yellow-400">
                    <FiStar fill="currentColor" />
                    <FiStar fill="currentColor" />
                    <FiStar fill="currentColor" />
                    <FiStar fill="currentColor" />
                    <FiStar fill="currentColor" />
                  </div>

                  <span className="text-gray-500 text-sm">({item.rating})</span>
                </div>

                {/* Price */}

                <div className="flex items-center gap-3 mt-5">
                  <span className="text-2xl font-bold text-indigo-600">
                    ₹{item.price}
                  </span>

                  <span className="text-gray-400 line-through">
                    ₹{item.oldPrice}
                  </span>
                </div>

                {/* Button */}
                <Link to="/ProductDetails">
                  <button className="mt-6 w-full bg-gray-900 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold transition duration-300">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
