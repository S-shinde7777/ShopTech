import React from "react";
import { FiArrowRight, FiHeart, FiShoppingCart, FiStar } from "react-icons/fi";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Urban Street Jacket",
    category: "Men's Fashion",
    price: 2499,
    oldPrice: 3999,
    rating: 4.8,
    badge: "Hot",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800",
  },
  {
    id: 2,
    name: "Classic Leather Bag",
    category: "Accessories",
    price: 1899,
    oldPrice: 2499,
    rating: 4.7,
    badge: "New",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
  },
  {
    id: 3,
    name: "Smart Fitness Watch",
    category: "Electronics",
    price: 4999,
    oldPrice: 6999,
    rating: 4.9,
    badge: "Best",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
  },
  {
    id: 4,
    name: "Noise Cancelling Earbuds",
    category: "Audio",
    price: 3499,
    oldPrice: 4999,
    rating: 4.8,
    badge: "Deal",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
  },
  {
    id: 5,
    name: "Premium Sneakers",
    category: "Shoes",
    price: 2999,
    oldPrice: 4999,
    rating: 4.9,
    badge: "Trend",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
  },
  {
    id: 6,
    name: "Minimalist Sunglasses",
    category: "Accessories",
    price: 1299,
    oldPrice: 1899,
    rating: 4.6,
    badge: "Top",
    image: "https://images.unsplash.com/photo-1577803947579-9f0d0a4f7c7b?w=800",
  },
  {
    id: 7,
    name: "Cotton Casual Shirt",
    category: "Men's Fashion",
    price: 1499,
    oldPrice: 2199,
    rating: 4.7,
    badge: "Fresh",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800",
  },
  {
    id: 8,
    name: "Wireless Speaker",
    category: "Home Audio",
    price: 4199,
    oldPrice: 5999,
    rating: 4.8,
    badge: "Save",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800",
  },
];

const Shop = () => {
  return (
    <section className="bg-slate-50 py-16">
      <div className="section-shell">
        <div className="mb-10 rounded-[2rem] bg-gradient-to-r from-slate-900 via-indigo-900 to-violet-800 p-8 text-white shadow-xl md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-200">Big savings</p>
              <h1 className="mt-3 text-4xl font-black md:text-5xl">Shop the latest trends</h1>
            </div>
            <Link to="/offers" className="primary-btn bg-white text-indigo-700 shadow-none hover:shadow-none">
              View offers
              <FiArrowRight />
            </Link>
          </div>
        </div>

        <div className="mb-10 flex flex-wrap gap-3">
          {['All', 'Men', 'Women', 'Electronics', 'Accessories', 'Shoes'].map((tab) => (
            <button
              key={tab}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                tab === 'All'
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:text-indigo-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <div key={product.id} className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_16px_30px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:shadow-[0_25px_55px_rgba(79,70,229,0.12)]">
              <div className="relative overflow-hidden">
                <img src={product.image} alt={product.name} className="h-72 w-full object-cover transition duration-500 group-hover:scale-110" />
                <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">{product.badge}</span>
                <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow hover:bg-red-500 hover:text-white">
                  <FiHeart size={18} />
                </button>
              </div>

              <div className="p-5">
                <p className="text-sm text-slate-500">{product.category}</p>
                <h3 className="mt-2 text-xl font-bold text-slate-900">{product.name}</h3>

                <div className="mt-3 flex items-center gap-2 text-yellow-400">
                  <FiStar fill="currentColor" />
                  <FiStar fill="currentColor" />
                  <FiStar fill="currentColor" />
                  <FiStar fill="currentColor" />
                  <FiStar fill="currentColor" />
                  <span className="ml-1 text-sm font-medium text-slate-500">({product.rating})</span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <span className="text-2xl font-black text-indigo-600">₹{product.price}</span>
                  <span className="text-sm text-slate-400 line-through">₹{product.oldPrice}</span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <Link to="/ProductDetails" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:text-indigo-600">
                    View
                  </Link>
                  <Link to="/cart" className="rounded-xl bg-indigo-600 px-3 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-700">
                    Add to cart
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Shop;
