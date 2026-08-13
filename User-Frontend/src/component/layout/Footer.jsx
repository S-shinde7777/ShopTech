import { Link } from "react-router-dom";
import {
  Globe,
  Camera,
  Send,
  Play,
  Mail,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  ShoppingBag,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const shopLinks = [
    { label: "All Products", path: "/shop" },
    { label: "Categories", path: "/categories" },
    { label: "Trending", path: "/shop" },
    { label: "Offers", path: "/offers" },
    { label: "New Arrivals", path: "/shop" },
  ];

  const accountLinks = [
    { label: "My Profile", path: "/profile" },
    { label: "My Orders", path: "/orders" },
    { label: "Wishlist", path: "/wishlist" },
    { label: "Cart", path: "/cart" },
  ];

  const supportLinks = [
    { label: "Contact Us", path: "/contact" },
    { label: "Shipping Information", path: "/contact" },
    { label: "Returns & Refunds", path: "/contact" },
    { label: "FAQs", path: "/contact" },
  ];

  const features = [
    {
      icon: Truck,
      title: "Fast delivery",
      description: "Quick & reliable shipping",
    },
    {
      icon: ShieldCheck,
      title: "Secure payments",
      description: "Protected checkout",
    },
    {
      icon: RotateCcw,
      title: "Easy returns",
      description: "Simple return process",
    },
    {
      icon: Headphones,
      title: "Helpful support",
      description: "We're here to help",
    },
  ];

  return (
    <footer className="mt-16">
      {/* =====================================================
          TRUST FEATURES
          ===================================================== */}

      <div className="border-y border-slate-200 bg-white">
        <div className="st-container">
          <div className="grid grid-cols-2 divide-x divide-slate-200 lg:grid-cols-4 lg:divide-y-0">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="flex items-center gap-3 px-3 py-5 sm:px-5 lg:py-7"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eeedff] text-[#635BFF]">
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-slate-900 sm:text-sm">
                      {feature.title}
                    </div>

                    <div className="mt-0.5 truncate text-[10px] font-medium text-slate-400 sm:text-xs">
                      {feature.description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================
          MAIN FOOTER
          ===================================================== */}

      <div className="bg-slate-950 text-white">
        <div className="st-container">
          <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12 lg:py-16">
            {/* =================================================
                BRAND
                ================================================= */}

            <div className="max-w-md">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white text-slate-950">
                  <ShoppingBag
                    size={20}
                    strokeWidth={2.5}
                  />
                </div>

                <div>
                  <div className="font-display text-xl font-bold tracking-[-0.04em]">
                    Shop<span className="text-[#8b83ff]">Tech</span>
                  </div>

                  <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Shop smarter
                  </div>
                </div>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                A modern shopping experience built around better products,
                honest value and a smoother way to discover what you need.
              </p>

              {/* Social */}

              <div className="mt-6 flex items-center gap-2.5">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  <Globe size={17} />
                </a>

                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  <Camera size={17} />
                </a>

                <a
                  href="#"
                  aria-label="Twitter"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  <Send size={17} />
                </a>

                <a
                  href="#"
                  aria-label="YouTube"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  <Play size={17} />
                </a>
              </div>
            </div>

            {/* =================================================
                SHOP
                ================================================= */}

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                Shop
              </h3>

              <div className="mt-5 space-y-3">
                {shopLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="block text-sm font-medium text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* =================================================
                ACCOUNT
                ================================================= */}

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                Account
              </h3>

              <div className="mt-5 space-y-3">
                {accountLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="block text-sm font-medium text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* =================================================
                SUPPORT
                ================================================= */}

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                Support
              </h3>

              <div className="mt-5 space-y-3">
                {supportLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="block text-sm font-medium text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* ===================================================
              NEWSLETTER
              =================================================== */}

          <div className="border-t border-white/10 py-8 lg:py-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Mail size={16} className="text-[#8b83ff]" />
                  Stay in the loop
                </div>

                <p className="mt-1.5 max-w-md text-xs leading-5 text-slate-500">
                  Get product drops, exclusive offers and useful shopping
                  updates without the spam.
                </p>
              </div>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                }}
                className="flex w-full gap-2"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[#8b83ff]/60 focus:bg-white/10"
                />

                <button
                  type="submit"
                  className="flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-slate-950 transition hover:bg-slate-100"
                >
                  Subscribe
                  <ArrowRight size={15} />
                </button>
              </form>
            </div>
          </div>

          {/* ===================================================
              BOTTOM BAR
              =================================================== */}

          <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-[11px] font-medium text-slate-500">
              © {currentYear} ShopTech. All rights reserved.
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium text-slate-500">
              <Link
                to="/contact"
                className="transition hover:text-slate-300"
              >
                Privacy
              </Link>

              <Link
                to="/contact"
                className="transition hover:text-slate-300"
              >
                Terms
              </Link>

              <Link
                to="/contact"
                className="transition hover:text-slate-300"
              >
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;