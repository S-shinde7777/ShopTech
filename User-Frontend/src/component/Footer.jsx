import React from "react";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiYoutube,
  FiSend,
} from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="mt-20 bg-slate-950 text-slate-300">
      <div className="border-b border-slate-800">
        <div className="section-shell flex flex-col items-center justify-between gap-8 py-14 lg:flex-row">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-400">
              Stay updated
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Subscribe for exclusive offers
            </h2>
            <p className="mt-2 text-slate-400">
              Get product drops, seasonal deals, and first access to our new collections.
            </p>
          </div>

          <div className="flex w-full max-w-xl overflow-hidden rounded-full border border-slate-700 bg-slate-900 shadow-lg shadow-slate-950/30">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 border-0 bg-transparent px-5 py-4 text-white outline-none placeholder:text-slate-500"
            />
            <button className="flex items-center justify-center bg-gradient-to-r from-indigo-600 to-violet-500 px-6 text-white transition hover:brightness-110">
              <FiSend size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="section-shell grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-500 text-lg font-black text-white">
              S
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-400">
                Premium
              </p>
              <h3 className="text-2xl font-black text-white">
                Shop<span className="text-indigo-400">Hub</span>
              </h3>
            </div>
          </div>

          <p className="text-slate-400 leading-7">
            Discover premium essentials and lifestyle picks curated for modern living.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Shop</h3>
          <ul className="space-y-3 text-slate-400">
            <li className="transition hover:text-white">Men</li>
            <li className="transition hover:text-white">Women</li>
            <li className="transition hover:text-white">Kids</li>
            <li className="transition hover:text-white">Accessories</li>
            <li className="transition hover:text-white">Sale</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Customer</h3>
          <ul className="space-y-3 text-slate-400">
            <li className="transition hover:text-white">My Account</li>
            <li className="transition hover:text-white">Wishlist</li>
            <li className="transition hover:text-white">Cart</li>
            <li className="transition hover:text-white">Track Order</li>
            <li className="transition hover:text-white">Returns</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Company</h3>
          <ul className="space-y-3 text-slate-400">
            <li className="transition hover:text-white"><a href="/">About us</a></li>
            <li className="transition hover:text-white"><a href="/offers">Careers</a></li>
            <li className="transition hover:text-white"><a href="/contact">Contact</a></li>
            <li className="transition hover:text-white"><a href="/shop">Privacy Policy</a></li>
            <li className="transition hover:text-white"><a href="/login">Terms & Conditions</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Contact</h3>
          <p className="mb-3 text-slate-400">📍 Mumbai, Maharashtra</p>
          <p className="mb-3 text-slate-400">📞 +91 9876543210</p>
          <p className="mb-6 text-slate-400">✉ support@shophub.com</p>

          <div className="flex gap-3">
            {[FiFacebook, FiInstagram, FiTwitter, FiYoutube].map((Icon, index) => (
              <button
                key={index}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-200 transition hover:bg-indigo-600 hover:text-white"
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="section-shell flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} ShopHub. All Rights Reserved.
          </p>

          <div className="flex gap-3">
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" className="h-7 rounded bg-white p-1" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-7 rounded bg-white p-1" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="MasterCard" className="h-7 rounded bg-white p-1" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;