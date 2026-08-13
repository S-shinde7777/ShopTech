import React from "react";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const Contact = () => {
  return (
    <section className="bg-slate-50 py-16">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-xl md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-300">Contact us</p>
          <h1 className="mt-3 text-4xl font-black">We’d love to hear from you</h1>
          <p className="mt-4 text-slate-300">
            Reach us for order support, product help, or partnership opportunities.
          </p>

          <div className="mt-8 space-y-5 text-slate-200">
            <div className="flex items-center gap-3">
              <FiPhone className="text-indigo-300" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3">
              <FiMail className="text-indigo-300" />
              <span>support@shophub.com</span>
            </div>
            <div className="flex items-center gap-3">
              <FiMapPin className="text-indigo-300" />
              <span>Mumbai, Maharashtra</span>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_40px_rgba(15,23,42,0.05)] md:p-10">
          <form className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Your name</label>
              <input type="text" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white" placeholder="Enter your name" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
              <input type="email" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white" placeholder="name@example.com" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Message</label>
              <textarea rows="5" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-400 focus:bg-white" placeholder="Tell us how we can help" />
            </div>
            <button type="button" className="primary-btn">Send message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
