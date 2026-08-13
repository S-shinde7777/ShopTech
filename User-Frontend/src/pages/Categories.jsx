import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Sparkles,
} from "lucide-react";

import { fetchCategories, fetchProducts, normalizeCategory, normalizeProduct } from "../utils/backendAdapter";
import SectionHeader from "../component/common/SectionHeader";

const Categories = () => {
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoryData, productData] = await Promise.all([
          fetchCategories(),
          fetchProducts(),
        ]);

        setCategories(categoryData.map((category, index) => normalizeCategory(category, index)));
        setProducts(productData.map((product, index) => normalizeProduct(product, index)));
      } catch (error) {
        console.error("Failed to load category data:", error);
        setCategories([]);
        setProducts([]);
      }
    };

    loadData();
  }, []);

  /* =========================================================
     CATEGORY DATA WITH REAL MOCK PRODUCT COUNTS
  ========================================================= */

  const enrichedCategories = useMemo(() => {
    return categories.map((category) => {
      const categoryProducts = products.filter(
        (product) =>
          String(product.CategoriesId) === String(category.id)
      );

      const productCount =
        categoryProducts.length > 0
          ? categoryProducts.length
          : category.productCount;

      const featuredProduct =
        categoryProducts[0];

      return {
        ...category,
        productCount,
        featuredProduct,
      };
    });
  }, [categories, products]);

  /* =========================================================
     SEARCH
  ========================================================= */

  const filteredCategories = useMemo(() => {
    const normalizedSearch =
      search.trim().toLowerCase();

    if (!normalizedSearch) {
      return enrichedCategories;
    }

    return enrichedCategories.filter(
      (category) => {
        const searchableText = [
          category.name,
          category.description,
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(
          normalizedSearch
        );
      }
    );
  }, [search, enrichedCategories]);

  const featuredCategories =
    filteredCategories.slice(0, 3);

  return (
    <div className="overflow-hidden">
      {/* =====================================================
          HERO / INTRO
      ===================================================== */}

      <section className="st-container pt-6 sm:pt-9 lg:pt-12">
        <div className="relative overflow-hidden rounded-[28px] bg-slate-950 px-5 py-9 shadow-2xl shadow-slate-900/10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
          {/* Glow */}

          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/75 backdrop-blur">
              <Sparkles
                size={11}
                className="text-indigo-300"
              />

              Explore ShopTech
            </div>

            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[0.98] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
              Find your world.
              <br />
              <span className="text-indigo-300">
                Start with a category.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Explore curated collections across technology, gaming,
              fashion, home and everything in between.
            </p>

            {/* Search */}

            <div className="relative mt-7 max-w-xl">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search categories..."
                className="h-12 w-full rounded-xl border border-white/10 bg-white/10 pl-11 pr-4 text-sm font-medium text-white outline-none placeholder:text-slate-500 backdrop-blur focus:border-indigo-300/40 focus:bg-white/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURED CATEGORY CARDS
      ===================================================== */}

      <section className="st-container st-section">
        <SectionHeader
          eyebrow="Start exploring"
          title="Popular categories"
          description="Jump into the categories shoppers are exploring most."
        />

        {filteredCategories.length === 0 ? (
          <div className="rounded-[26px] border border-slate-200 bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eeedff] text-[#635BFF]">
              <Search size={22} />
            </div>

            <h2 className="mt-5 font-display text-xl font-bold text-slate-950">
              No category found
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Try searching for electronics, fashion, gaming or home.
            </p>

            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-5 st-btn-primary"
            >
              Show all categories
            </button>
          </div>
        ) : (
          <>
            {/* =================================================
                FEATURED DESKTOP
            ================================================= */}

            <div className="hidden gap-4 lg:grid lg:grid-cols-[1.25fr_0.75fr]">
              {featuredCategories[0] && (
                <CategoryFeatureCard
                  category={featuredCategories[0]}
                  large
                />
              )}

              <div className="grid gap-4">
                {featuredCategories
                  .slice(1, 3)
                  .map((category) => (
                    <CategoryFeatureCard
                      key={category.id}
                      category={category}
                    />
                  ))}
              </div>
            </div>

            {/* =================================================
                MOBILE / TABLET FEATURED
            ================================================= */}

            <div className="grid grid-cols-2 gap-3 lg:hidden">
              {featuredCategories.map(
                (category) => (
                  <CategoryFeatureCard
                    key={category.id}
                    category={category}
                    mobile
                  />
                )
              )}
            </div>
          </>
        )}
      </section>

      {/* =====================================================
          ALL CATEGORIES
      ===================================================== */}

      {filteredCategories.length > 0 && (
        <section className="st-container pb-20">
          <SectionHeader
            eyebrow="All collections"
            title="Everything in one place"
            description="Browse the full ShopTech catalog by category."
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5">
            {filteredCategories.map(
              (category) => {
                const Icon = category.icon;

                return (
                  <Link
                    key={category.id}
                    to={`/shop?category=${category.id}`}
                    className="group relative overflow-hidden rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_2px_12px_rgba(16,24,40,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(16,24,40,0.08)] sm:p-5"
                  >
                    {/* Background tint */}

                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-70`}
                    />

                    <div className="relative">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${category.iconBg} ${category.iconColor} transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon
                          size={22}
                          strokeWidth={2}
                        />
                      </div>

                      <h3 className="mt-6 font-display text-sm font-bold tracking-[-0.02em] text-slate-950 sm:text-base">
                        {category.name}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-[10px] leading-5 text-slate-400 sm:text-xs">
                        {category.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-[9px] font-bold text-slate-400 sm:text-[10px]">
                          {category.productCount} products
                        </span>

                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-50 text-slate-300 transition group-hover:bg-[#eeedff] group-hover:text-[#635BFF]">
                          <ArrowRight size={13} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              }
            )}
          </div>
        </section>
      )}
    </div>
  );
};

/* =========================================================
   FEATURED CATEGORY CARD
========================================================= */

const CategoryFeatureCard = ({
  category,
  large = false,
  mobile = false,
}) => {
  const Icon = category.icon;

  const product = category.featuredProduct;

  return (
    <Link
      to={`/shop?category=${category.id}`}
      className={`group relative overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_3px_15px_rgba(16,24,40,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(16,24,40,0.10)] ${
        large
          ? "min-h-[370px]"
          : "min-h-[178px]"
      } ${
        mobile ? "min-h-[215px]" : ""
      }`}
    >
      {/* ===================================================
          PRODUCT IMAGE
      =================================================== */}

      {product?.productImage && (
        <img
          src={product.productImage}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105 ${
            large
              ? "opacity-45"
              : "opacity-20"
          }`}
        />
      )}

      {/* Overlay */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/80 to-slate-950/25" />

      {/* ===================================================
          CONTENT
      =================================================== */}

      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${category.iconBg} ${category.iconColor}`}
          >
            <Icon size={22} />
          </div>

          <div className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[9px] font-bold text-white/80 backdrop-blur">
            {category.productCount} products
          </div>
        </div>

        <div className="mt-auto max-w-md">
          <h3
            className={`font-display font-bold leading-[1] tracking-[-0.04em] text-white ${
              large
                ? "text-3xl sm:text-4xl"
                : "text-xl sm:text-2xl"
            }`}
          >
            {category.name}
          </h3>

          <p
            className={`mt-2 leading-6 text-slate-300 ${
              large
                ? "max-w-md text-sm"
                : "text-[10px] sm:text-xs"
            }`}
          >
            {category.description}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-white">
            Explore category

            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 transition group-hover:translate-x-1 group-hover:bg-white/20">
              <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Categories;