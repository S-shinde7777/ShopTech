import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const collections = [
  {
    id: 1,
    title: "Street Style",
    subtitle: "120+ Products",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200",
  },
  {
    id: 2,
    title: "Luxury Watches",
    subtitle: "80+ Products",
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=1200",
  },
  {
    id: 3,
    title: "Modern Sneakers",
    subtitle: "150+ Products",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200",
  },
];

const TrendingCollections = () => {
  return (
    <section className="bg-white py-20">
      <div className="section-shell">
        <div className="mb-12 flex flex-col items-end justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="amazon-tag">Trending now</span>
            <h2 className="mt-4 text-4xl font-black text-slate-900">Trending collections</h2>
            <p className="mt-3 max-w-xl text-slate-600">
              Explore the hottest picks loved by shoppers across fashion, lifestyle and tech.
            </p>
          </div>

          <Link to="/shop" className="secondary-btn">
            View all collections
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {collections.map((item) => (
            <div
              key={item.id}
              className="amazon-grid group relative h-[500px] overflow-hidden rounded-[2rem]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-200">
                  {item.subtitle}
                </span>
                <h3 className="mt-3 text-4xl font-black text-white">{item.title}</h3>

                <Link
                  to="/shop"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 hover:bg-[#ffd814]"
                >
                  Explore collection
                  <FiArrowUpRight />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-[2rem] bg-gradient-to-r from-[#131921] via-[#1f2937] to-[#111827] p-8 text-white shadow-xl md:p-10">
          <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#ffd814]">Limited time</span>
              <h2 className="mt-3 text-4xl font-black">Get extra 20% off</h2>
              <p className="mt-3 text-slate-300">
                Use coupon code <span className="font-bold text-[#ffd814]">TREND20</span> at checkout.
              </p>
            </div>

            <Link to="/offers" className="amazon-btn px-8 py-4 text-base">
              Shop now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingCollections;