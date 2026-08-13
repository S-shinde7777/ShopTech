import React from "react";
import { FiArrowRight, FiHeart, FiShoppingCart, FiStar } from "react-icons/fi";
import { Link } from "react-router-dom";

const wishlistItems = [
  {
    id: 1,
    name: "Premium Headphones",
    category: "Audio",
    price: 3499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
  },
  {
    id: 2,
    name: "Travel Backpack",
    category: "Accessories",
    price: 2199,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
  },
  {
    id: 3,
    name: "Smart Watch Pro",
    category: "Gadgets",
    price: 4999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
  },
];

const Wishlist = () => {
  return (
    <section className="bg-slate-50 py-16">
      <div className="section-shell">
        <div className="mb-10 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">Saved items</p>
            <h1 className="mt-3 text-4xl font-black text-slate-900">Your wishlist</h1>
          </div>
          <Link to="/shop" className="secondary-btn">
            Continue shopping
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {wishlistItems.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_20px_40px_rgba(15,23,42,0.05)]">
              <div className="relative">
                <img src={item.image} alt={item.name} className="h-72 w-full object-cover" />
                <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-lg">
                  <FiHeart fill="currentColor" />
                </button>
              </div>

              <div className="p-6">
                <p className="text-sm text-slate-500">{item.category}</p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">{item.name}</h3>

                <div className="mt-3 flex items-center gap-2 text-yellow-400">
                  <FiStar fill="currentColor" />
                  <FiStar fill="currentColor" />
                  <FiStar fill="currentColor" />
                  <FiStar fill="currentColor" />
                  <FiStar fill="currentColor" />
                  <span className="text-sm text-slate-500">4.9</span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-4">
                  <span className="text-2xl font-black text-indigo-600">₹{item.price}</span>
                  <Link to="/cart" className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
                    <FiShoppingCart />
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

export default Wishlist;
