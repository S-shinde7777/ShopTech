import React from "react";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";

const cartItems = [
  {
    id: 1,
    name: "Nike Air Max 270",
    color: "Black / White",
    size: "9 UK",
    price: 2999,
    qty: 1,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
  },
  {
    id: 2,
    name: "Urban Leather Tote",
    color: "Brown",
    size: "One Size",
    price: 1899,
    qty: 1,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
  },
];

const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
const shipping = subtotal > 5000 ? 0 : 199;
const total = subtotal + shipping;

const Cart = () => {
  return (
    <section className="bg-slate-50 py-16">
      <div className="section-shell">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">Your cart</p>
          <h1 className="mt-3 text-4xl font-black text-slate-900">Shopping bag</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="space-y-5">
            {cartItems.map((item) => (
              <div key={item.id} className="flex flex-col gap-4 rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center">
                <img src={item.image} alt={item.name} className="h-28 w-full rounded-2xl object-cover md:w-28" />

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{item.name}</h3>
                      <p className="mt-1 text-sm text-slate-500">{item.color} • {item.size}</p>
                    </div>
                    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white">
                      <FiTrash2 size={16} />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                      <button className="px-3 py-2 text-slate-600 hover:text-indigo-600"><FiMinus /></button>
                      <span className="min-w-10 text-center font-bold text-slate-800">{item.qty}</span>
                      <button className="px-3 py-2 text-slate-600 hover:text-indigo-600"><FiPlus /></button>
                    </div>

                    <span className="text-xl font-black text-indigo-600">₹{item.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.06)]">
            <h2 className="text-2xl font-black text-slate-900">Order summary</h2>

            <div className="mt-6 space-y-4 text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount</span>
                <span className="text-green-600">-₹500</span>
              </div>
            </div>

            <div className="my-6 border-t border-slate-200 pt-5">
              <div className="flex items-center justify-between text-lg font-bold text-slate-900">
                <span>Total</span>
                <span>₹{total - 500}</span>
              </div>
            </div>

            <Link to="/" className="primary-btn w-full">
              Proceed to checkout
            </Link>
            <Link to="/shop" className="secondary-btn mt-3 w-full">
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Cart;
