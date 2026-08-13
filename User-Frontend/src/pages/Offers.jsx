import React from "react";
import { FiArrowRight, FiTag } from "react-icons/fi";
import { Link } from "react-router-dom";

const offers = [
  {
    title: "Weekend Mega Sale",
    subtitle: "Up to 70% off",
    description: "On selected fashion, electronics and lifestyle essentials.",
    color: "from-red-500 to-pink-500",
  },
  {
    title: "Super Saver Combo",
    subtitle: "Buy 2 get 1 free",
    description: "Perfect for everyday essentials and gifting moments.",
    color: "from-indigo-600 to-violet-600",
  },
  {
    title: "Fresh Arrival Drops",
    subtitle: "New season launch",
    description: "Discover latest trends with limited-time pricing.",
    color: "from-emerald-500 to-teal-600",
  },
];

const Offers = () => {
  return (
    <section className="bg-slate-50 py-16">
      <div className="section-shell">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">Special offers</p>
          <h1 className="mt-3 text-4xl font-black text-slate-900 md:text-5xl">Best deals this week</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {offers.map((offer) => (
            <div key={offer.title} className={`overflow-hidden rounded-[2rem] bg-gradient-to-br ${offer.color} p-[1px] shadow-xl`}>
              <div className="h-full rounded-[2rem] bg-slate-950/90 p-8 text-white">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <FiTag size={22} />
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-300">Offer</p>
                <h2 className="mt-3 text-3xl font-black">{offer.title}</h2>
                <p className="mt-3 text-lg font-semibold text-indigo-200">{offer.subtitle}</p>
                <p className="mt-4 text-slate-300">{offer.description}</p>
                <Link to="/shop" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-slate-900 transition hover:bg-indigo-100">
                  Shop now
                  <FiArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;
