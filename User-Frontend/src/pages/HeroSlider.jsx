import React from "react";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,216,20,0.15),transparent_20%),linear-gradient(180deg,#f8fafc_0%,#eff6ff_100%)] pb-16 pt-10 md:pt-16">
      <div className="absolute -left-16 top-0 h-80 w-80 rounded-full bg-[#ffd814]/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />

      <div className="section-shell relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="amazon-tag">Deals of the day</span>

            <h1 className="mt-6 text-4xl font-black leading-tight text-slate-900 md:text-5xl lg:text-6xl">
              Upgrade your <span className="text-[#b45309]">everyday life</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              Smart gadgets, premium fashion, home essentials and top brands all in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/shop" className="primary-btn">
                Shop Now
                <FiArrowRight />
              </Link>
              <Link to="/Categories" className="secondary-btn">
                Explore Collection
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
              {[
                ['15K+', 'Happy customers'],
                ['500+', 'Top products'],
                ['4.9★', 'Buyer rating'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                  <div className="text-2xl font-black text-slate-900">{value}</div>
                  <p className="mt-1 text-xs text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute left-0 top-12 z-20 rounded-2xl border border-[#facc15] bg-white p-4 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Limited offer</p>
              <h2 className="mt-1 text-3xl font-black text-red-500">70% OFF</h2>
            </div>

            <div className="relative w-full max-w-xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_35px_80px_rgba(15,23,42,0.08)]">
              <div className="absolute inset-0 rounded-[2rem] bg-[#ffd814]/10 blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200"
                alt="Hero shopping product"
                className="relative h-[420px] w-full rounded-[1.5rem] object-cover"
              />
            </div>

            <div className="absolute bottom-6 right-2 rounded-2xl bg-white p-4 shadow-xl">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">New arrival</p>
              <h4 className="mt-1 font-bold text-slate-900">Luxury Sneakers</h4>
              <span className="mt-1 block text-lg font-black text-[#b45309]">₹2,999</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between">
          <div className="flex gap-3">
            <button className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-[#131921] hover:text-[#ffd814]">
              <FiChevronLeft />
            </button>
            <button className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-[#131921] hover:text-[#ffd814]">
              <FiChevronRight />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="h-2.5 w-10 rounded-full bg-[#f59e0b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;