import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  Flame,
  Percent,
  Sparkles,
  Zap,
} from "lucide-react";

import { fetchBanners, fetchProducts, normalizeBanner, normalizeProduct } from "../utils/backendAdapter";

import ProductGrid from "../component/product/ProductGrid";
import SectionHeader from "../component/common/SectionHeader";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const Offers = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [promoBanners, setPromoBanners] = useState([]);

  const {
    wishlistIds,
    toggleWishlist,
  } = useWishlist();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productData, bannerData] = await Promise.all([
          fetchProducts(),
          fetchBanners(),
        ]);

        setProducts(productData.map((product, index) => normalizeProduct(product, index)));
        setPromoBanners(bannerData.map((banner, index) => normalizeBanner(banner, index)).filter((banner) => banner.type === "promo"));
      } catch (error) {
        console.error("Failed to load offers data:", error);
        setProducts([]);
        setPromoBanners([]);
      }
    };

    loadData();
  }, []);

  /* =========================================================
     OFFER PRODUCTS
  ========================================================= */

  const offerProducts = useMemo(() => {
    return [...products]
      .filter(
        (product) =>
          Number(product.discount || 0) > 0 &&
          Number(product.stock || 0) > 0
      )
      .sort(
        (a, b) =>
          Number(b.discount || 0) -
          Number(a.discount || 0)
      );
  }, [products]);

  /* =========================================================
     OFFER STATISTICS
  ========================================================= */

  const stats = useMemo(() => {
    const averageDiscount =
      offerProducts.length > 0
        ? Math.round(
            offerProducts.reduce(
              (total, product) =>
                total +
                Number(product.discount || 0),
              0
            ) / offerProducts.length
          )
        : 0;

    const biggestDiscount =
      offerProducts.length > 0
        ? Math.max(
            ...offerProducts.map(
              (product) =>
                Number(product.discount || 0)
            )
          )
        : 0;

    return {
      total: offerProducts.length,
      averageDiscount,
      biggestDiscount,
    };
  }, [offerProducts]);

  return (
    <div className="overflow-hidden">
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="st-container pt-6 sm:pt-9 lg:pt-12">
        <div className="relative overflow-hidden rounded-[30px] bg-slate-950 px-5 py-10 shadow-2xl shadow-slate-900/10 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
          {/* Glow */}

          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet-600/25 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-indigo-600/15 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            {/* =================================================
                LEFT
            ================================================= */}

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/75 backdrop-blur">
                <Zap
                  size={11}
                  className="fill-yellow-400 text-yellow-400"
                />

                ShopTech offers
              </div>

              <h1 className="mt-5 max-w-2xl font-display text-[40px] font-bold leading-[0.96] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
                Good products.
                <br />
                <span className="text-indigo-300">
                  Better prices.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                Discover limited-time discounts, hot deals and products
                worth grabbing before the prices move back up.
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href="#deals"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-slate-100"
                >
                  Shop deals
                  <ArrowRight size={16} />
                </a>

                <Link
                  to="/shop"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/10"
                >
                  Browse everything
                </Link>
              </div>
            </div>

            {/* =================================================
                STATS
            ================================================= */}

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <OfferStat
                icon={Percent}
                value={`${stats.averageDiscount}%`}
                label="Avg. discount"
              />

              <OfferStat
                icon={Flame}
                value={`${stats.biggestDiscount}%`}
                label="Biggest deal"
              />

              <OfferStat
                icon={Sparkles}
                value={`${stats.total}`}
                label="Deals live"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          QUICK DEAL STRIP
      ===================================================== */}

      <section className="st-container pt-7 sm:pt-9">
        <div className="grid gap-3 sm:grid-cols-3">
          <DealHighlight
            icon={Zap}
            title="Flash deals"
            description="Limited-time prices"
          />

          <DealHighlight
            icon={Percent}
            title="Big discounts"
            description="Save on selected products"
          />

          <DealHighlight
            icon={Clock3}
            title="Act before it ends"
            description="Deals can change anytime"
          />
        </div>
      </section>

      {/* =====================================================
          PROMO BANNER
      ===================================================== */}

      <section className="st-container pt-10 sm:pt-12">
        <div className="grid gap-4 md:grid-cols-2">
          {promoBanners.slice(0, 2).map((banner) => (
            <Link
              key={banner.id}
              to={banner.buttonLink}
              className="group relative min-h-[240px] overflow-hidden rounded-[26px] bg-slate-950"
            >
              <img
                src={banner.image}
                alt={banner.title}
                className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-700 group-hover:scale-105 group-hover:opacity-60"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/65 to-transparent" />

              <div className="relative flex h-full min-h-[240px] flex-col justify-end p-5 sm:p-7">
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                  {banner.eyebrow}
                </div>

                <h2 className="mt-2 max-w-sm font-display text-2xl font-bold leading-none tracking-[-0.04em] text-white sm:text-3xl">
                  {banner.title}
                </h2>

                <div className="mt-4 inline-flex w-fit items-center gap-2 text-xs font-bold text-white">
                  {banner.buttonText}

                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================
          DEAL PRODUCTS
      ===================================================== */}

      <section
        id="deals"
        className="st-container st-section pb-20"
      >
        <SectionHeader
          eyebrow="Live deals"
          title="Deals worth grabbing"
          description="Products currently carrying a discount. Sort and compare them just like the main shop."
          actionText="View all products"
          actionLink="/shop"
        />

        <ProductGrid
          products={offerProducts}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
          wishlistIds={wishlistIds}
          emptyTitle="No deals right now"
          emptyDescription="New offers will appear here when campaigns go live."
          emptyActionText="Browse shop"
          emptyActionLink="/shop"
        />
      </section>
    </div>
  );
};

/* =========================================================
   OFFER STAT
========================================================= */

const OfferStat = ({
  icon: Icon,
  value,
  label,
}) => {
  return (
    <div className="rounded-[20px] border border-white/10 bg-white/10 p-4 backdrop-blur sm:p-5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-indigo-200">
        <Icon size={17} />
      </div>

      <div className="mt-5 font-display text-2xl font-bold tracking-[-0.04em] text-white sm:text-3xl">
        {value}
      </div>

      <div className="mt-1 text-[9px] font-semibold leading-4 text-slate-500 sm:text-[10px]">
        {label}
      </div>
    </div>
  );
};

/* =========================================================
   DEAL HIGHLIGHT
========================================================= */

const DealHighlight = ({
  icon: Icon,
  title,
  description,
}) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_2px_12px_rgba(16,24,40,0.04)]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eeedff] text-[#635BFF]">
        <Icon size={17} />
      </div>

      <div>
        <div className="text-xs font-bold text-slate-900 sm:text-sm">
          {title}
        </div>

        <div className="mt-0.5 text-[10px] font-medium text-slate-400">
          {description}
        </div>
      </div>
    </div>
  );
};

export default Offers;