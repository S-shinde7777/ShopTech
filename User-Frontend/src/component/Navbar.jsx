import React, { useState } from "react";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiMapPin,
  FiX,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#131921] text-white">
        <div className="section-shell flex items-center justify-between gap-4 py-2.5 text-sm">
          <div className="flex items-center gap-3 text-slate-200">
            <FiMapPin className="text-[#ffd814]" />
            <span>Deliver to India</span>
          </div>

          <div className="hidden sm:flex items-center gap-5 text-slate-200">
            <Link to="/login" className="transition hover:text-[#ffd814]">
              Login
            </Link>
            <Link to="/register" className="transition hover:text-[#ffd814]">
              Register
            </Link>
          </div>
        </div>
      </div>

      <div className="amazon-yellow">
        <div className="section-shell flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#131921] text-lg font-black text-[#ffd814] shadow-md">
              TS
            </div>
            <div className="leading-none text-left">
              <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#374151]">
                Online
              </span>
              <span className="text-2xl font-black tracking-tight text-[#111827]">
                Tech<span className="text-[#b45309]">Shop</span>
              </span>
            </div>
          </Link>

          <div className="hidden min-w-0 flex-1 md:block">
            <div className="flex items-center overflow-hidden rounded-xl border border-[#1f2937] bg-white shadow-sm">
              <button className="border-r border-slate-200 bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-700">
                All
              </button>
              <input
                type="text"
                placeholder="Search Amazon.in"
                className="w-full border-0 bg-transparent px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
              <button className="bg-[#febd69] px-5 py-3 text-[#111827] hover:bg-[#f3a847]">
                <FiSearch size={18} />
              </button>
            </div>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/login" className="rounded-lg border border-[#1f2937] bg-[#f9fafb] px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200">
              Hello, sign in
            </Link>
            <Link to="/cart" className="relative rounded-lg border border-[#1f2937] bg-[#f9fafb] px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200">
              Orders
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/wishlist" className="relative hidden rounded-full border border-[#1f2937] bg-white/80 p-2.5 text-slate-700 hover:bg-white sm:inline-flex">
              <FiHeart size={18} />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                2
              </span>
            </Link>

            <Link to="/cart" className="relative rounded-full border border-[#1f2937] bg-white/80 p-2.5 text-slate-700 hover:bg-white">
              <FiShoppingCart size={18} />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#ff9900] text-[10px] font-bold text-[#111827]">
                3
              </span>
            </Link>

            <Link to="/login" className="hidden rounded-full border border-[#1f2937] bg-white/80 p-2.5 text-slate-700 hover:bg-white sm:inline-flex">
              <FiUser size={18} />
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex rounded-xl border border-[#1f2937] bg-[#f9fafb] p-2.5 text-slate-700 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>
      </div>

      <nav className="border-b border-slate-200 bg-[#232f3e] text-white">
        <div className="section-shell flex h-12 items-center justify-between gap-4 text-sm">
          <div className="hidden items-center gap-6 md:flex">
            <Link to="/shop" className="font-medium text-slate-100 hover:text-[#ffd814]">All</Link>
            <Link to="/shop" className="font-medium text-slate-100 hover:text-[#ffd814]">Best Sellers</Link>
            <Link to="/Categories" className="font-medium text-slate-100 hover:text-[#ffd814]">Categories</Link>
            <Link to="/offers" className="font-medium text-slate-100 hover:text-[#ffd814]">Today's Deals</Link>
            <Link to="/contact" className="font-medium text-slate-100 hover:text-[#ffd814]">Customer Service</Link>
          </div>
          <Link to="/offers" className="font-semibold text-[#ffd814]">Prime Day Offers</Link>
        </div>

        {isMenuOpen && (
          <div className="border-t border-white/10 bg-[#232f3e] md:hidden">
            <div className="section-shell flex flex-col gap-3 py-4 text-sm text-slate-200">
              <Link to="/shop" onClick={() => setIsMenuOpen(false)}>All</Link>
              <Link to="/Categories" onClick={() => setIsMenuOpen(false)}>Categories</Link>
              <Link to="/offers" onClick={() => setIsMenuOpen(false)}>Today's Deals</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Customer Service</Link>
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setIsMenuOpen(false)}>Register</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;