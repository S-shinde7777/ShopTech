import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowDownUp,
  ChevronDown,
  Filter,
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
} from "lucide-react";

import { fetchCategories, fetchProducts, normalizeCategory, normalizeProduct } from "../utils/backendAdapter";

import ProductGrid from "../component/product/ProductGrid";
import Rating from "../component/common/Rating";
import SectionHeader from "../component/common/SectionHeader";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const Shop = () => {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const { addToCart } = useCart();

  const {
    wishlistIds,
    toggleWishlist,
  } = useWishlist();

  /* =========================================================
     URL PARAMS
  ========================================================= */

  const initialSearch = searchParams.get("search") || "";
  const initialCategory =
    searchParams.get("category") || "all";

  /* =========================================================
     STATE
  ========================================================= */

  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] =
    useState(initialCategory);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [maxPrice, setMaxPrice] = useState(50000);

  const [minRating, setMinRating] = useState(0);

  const [sortBy, setSortBy] = useState("featured");

  const [filterOpen, setFilterOpen] = useState(false);

  /* =========================================================
     SYNC URL -> STATE
  ========================================================= */

  useEffect(() => {
    setSearch(initialSearch);
    setSelectedCategory(initialCategory);
  }, [initialSearch, initialCategory]);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [productData, categoryData] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);

        setProducts(productData.map((product, index) => normalizeProduct(product, index)));
        setCategories(categoryData.map((category, index) => normalizeCategory(category, index)));
      } catch (error) {
        console.error("Failed to load shop data:", error);
        setProducts([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  /* =========================================================
     CATEGORY OPTIONS
  ========================================================= */

  const categoryOptions = useMemo(() => {
    return [
      {
        id: "all",
        name: "All products",
        productCount: products.length,
      },
      ...categories.map((category) => ({
        id: category.id,
        name: category.name,
        productCount: products.filter(
          (product) =>
            String(product.CategoriesId) === String(category.id)
        ).length,
      })),
    ];
  }, [categories, products]);

  /* =========================================================
     FILTER PRODUCTS
  ========================================================= */

  const filteredProducts = useMemo(() => {
    let result = [...products];

    const normalizedSearch =
      search.trim().toLowerCase();

    if (normalizedSearch) {
      result = result.filter((product) => {
        const searchableText = [
          product.productName,
          product.brand,
          product.categoryName,
          product.productDescription,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(normalizedSearch);
      });
    }

    if (selectedCategory !== "all") {
      result = result.filter(
        (product) =>
          product.CategoriesId === selectedCategory
      );
    }

    result = result.filter(
      (product) =>
        Number(product.productPrice || 0) <= maxPrice
    );

    if (minRating > 0) {
      result = result.filter(
        (product) =>
          Number(product.rating || 0) >= minRating
      );
    }

    switch (sortBy) {
      case "price-low":
        result.sort(
          (a, b) =>
            Number(a.productPrice || 0) -
            Number(b.productPrice || 0)
        );
        break;

      case "price-high":
        result.sort(
          (a, b) =>
            Number(b.productPrice || 0) -
            Number(a.productPrice || 0)
        );
        break;

      case "rating":
        result.sort(
          (a, b) =>
            Number(b.rating || 0) -
            Number(a.rating || 0)
        );
        break;

      case "discount":
        result.sort(
          (a, b) =>
            Number(b.discount || 0) -
            Number(a.discount || 0)
        );
        break;

      case "newest":
        result.reverse();
        break;

      default:
        result.sort(
          (a, b) =>
            Number(Boolean(b.isFeatured)) -
            Number(Boolean(a.isFeatured))
        );
        break;
    }

    return result;
  }, [
    search,
    selectedCategory,
    maxPrice,
    minRating,
    sortBy,
    products,
  ]);

  /* =========================================================
     ACTIVE FILTER COUNT
  ========================================================= */

  const activeFilterCount =
    Number(selectedCategory !== "all") +
    Number(maxPrice < 50000) +
    Number(minRating > 0);

  /* =========================================================
     SEARCH SUBMIT
  ========================================================= */

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    const nextParams = new URLSearchParams(
      searchParams
    );

    if (search.trim()) {
      nextParams.set(
        "search",
        search.trim()
      );
    } else {
      nextParams.delete("search");
    }

    setSearchParams(nextParams);
  };

  /* =========================================================
     CATEGORY CHANGE
  ========================================================= */

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);

    const nextParams = new URLSearchParams(
      searchParams
    );

    if (categoryId === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", categoryId);
    }

    setSearchParams(nextParams);

    setFilterOpen(false);
  };

  /* =========================================================
     RESET FILTERS
  ========================================================= */

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setMaxPrice(50000);
    setMinRating(0);
    setSortBy("featured");

    const nextParams = new URLSearchParams();

    setSearchParams(nextParams);
  };

  return (
    <div className="st-container pb-20 pt-5 sm:pt-8">
      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <SectionHeader
        eyebrow="Shop everything"
        title="Find something worth buying."
        description="Explore our collection, narrow it down with smart filters and discover products made for your everyday."
      />

      {/* =====================================================
          SEARCH BAR
      ===================================================== */}

      <form
        onSubmit={handleSearchSubmit}
        className="mb-5"
      >
        <div className="relative">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search products, brands and categories..."
            className="st-input min-h-12 pl-11 pr-24"
          />

          <button
            type="submit"
            className="absolute right-1.5 top-1.5 flex min-h-9 items-center justify-center rounded-[10px] bg-slate-950 px-3 text-xs font-bold text-white transition hover:bg-[#635BFF]"
          >
            Search
          </button>
        </div>
      </form>

      {/* =====================================================
          MOBILE FILTER / SORT BAR
      ===================================================== */}

      <div className="mb-5 flex gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700"
        >
          <SlidersHorizontal size={16} />

          Filters

          {activeFilterCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#635BFF] px-1 text-[9px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div className="relative flex-1">
          <ArrowDownUp
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <select
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value)
            }
            className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-9 pr-8 text-xs font-bold text-slate-700 outline-none"
          >
            <option value="featured">
              Featured
            </option>

            <option value="newest">
              Newest
            </option>

            <option value="price-low">
              Price: Low to High
            </option>

            <option value="price-high">
              Price: High to Low
            </option>

            <option value="rating">
              Top Rated
            </option>

            <option value="discount">
              Biggest Discount
            </option>
          </select>

          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
      </div>

      {/* =====================================================
          DESKTOP FILTER AREA
      ===================================================== */}

      <div className="hidden lg:grid lg:grid-cols-[240px_1fr] lg:gap-8">
        {/* ===================================================
            SIDEBAR
        =================================================== */}

        <aside className="self-start">
          <div className="sticky top-24 rounded-[22px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)]">
            {/* Sidebar title */}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                <Filter size={16} />

                Filters
              </div>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex items-center gap-1 text-[10px] font-bold text-[#635BFF]"
                >
                  <RotateCcw size={11} />
                  Reset
                </button>
              )}
            </div>

            {/* =================================================
                CATEGORY
            ================================================= */}

            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
                Categories
              </div>

              <div className="space-y-1">
                {categoryOptions.map(
                  (category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() =>
                        handleCategoryChange(
                          category.id
                        )
                      }
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                        selectedCategory ===
                        category.id
                          ? "bg-[#eeedff] text-[#635BFF]"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span className="text-xs font-semibold">
                        {category.name}
                      </span>

                      <span className="text-[10px] font-bold opacity-50">
                        {category.productCount}
                      </span>
                    </button>
                  )
                )}
              </div>
            </div>

            {/* =================================================
                PRICE
            ================================================= */}

            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
                  Max price
                </div>

                <span className="text-xs font-bold text-slate-900">
                  ₹{maxPrice.toLocaleString("en-IN")}
                </span>
              </div>

              <input
                type="range"
                min="500"
                max="50000"
                step="500"
                value={maxPrice}
                onChange={(event) =>
                  setMaxPrice(
                    Number(event.target.value)
                  )
                }
                className="w-full accent-[#635BFF]"
              />

              <div className="mt-2 flex justify-between text-[9px] font-semibold text-slate-400">
                <span>₹500</span>
                <span>₹50K+</span>
              </div>
            </div>

            {/* =================================================
                RATING
            ================================================= */}

            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
                Rating
              </div>

              <div className="space-y-1">
                {[4, 3, 2].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() =>
                      setMinRating(
                        minRating === rating
                          ? 0
                          : rating
                      )
                    }
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 transition ${
                      minRating === rating
                        ? "bg-[#eeedff]"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <Rating
                      value={rating}
                      size={12}
                      showValue={false}
                      showReviews={false}
                    />

                    <span
                      className={`text-[11px] font-semibold ${
                        minRating === rating
                          ? "text-[#635BFF]"
                          : "text-slate-500"
                      }`}
                    >
                      & up
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* ===================================================
            PRODUCT AREA
        =================================================== */}

        <div className="min-w-0">
          {/* Toolbar */}

          <div className="mb-5 flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="text-sm font-bold text-slate-950">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1
                  ? "product"
                  : "products"}
              </div>

              <div className="mt-0.5 text-[11px] text-slate-400">
                Showing results for your selection
              </div>
            </div>

            <div className="relative">
              <ArrowDownUp
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value)
                }
                className="h-10 appearance-none rounded-xl border border-slate-200 bg-white pl-9 pr-8 text-xs font-bold text-slate-700 outline-none"
              >
                <option value="featured">
                  Featured
                </option>

                <option value="newest">
                  Newest
                </option>

                <option value="price-low">
                  Price: Low to High
                </option>

                <option value="price-high">
                  Price: High to Low
                </option>

                <option value="rating">
                  Top Rated
                </option>

                <option value="discount">
                  Biggest Discount
                </option>
              </select>

              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>

          {/* Active filters */}

          {(search.trim() ||
            selectedCategory !== "all" ||
            minRating > 0 ||
            maxPrice < 50000) && (
            <div className="mb-5 flex flex-wrap gap-2">
              {search.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");

                    const nextParams =
                      new URLSearchParams(
                        searchParams
                      );

                    nextParams.delete("search");
                    setSearchParams(
                      nextParams
                    );
                  }}
                  className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-bold text-slate-600"
                >
                  Search: {search}
                  <X size={12} />
                </button>
              )}

              {selectedCategory !== "all" && (
                <button
                  type="button"
                  onClick={() =>
                    handleCategoryChange("all")
                  }
                  className="flex items-center gap-1.5 rounded-full bg-[#eeedff] px-3 py-1.5 text-[10px] font-bold text-[#635BFF]"
                >
                  {
                    categoryOptions.find(
                      (category) =>
                        category.id ===
                        selectedCategory
                    )?.name
                  }

                  <X size={12} />
                </button>
              )}

              {minRating > 0 && (
                <button
                  type="button"
                  onClick={() => setMinRating(0)}
                  className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-bold text-amber-700"
                >
                  {minRating}+ rating
                  <X size={12} />
                </button>
              )}

              {maxPrice < 50000 && (
                <button
                  type="button"
                  onClick={() => setMaxPrice(50000)}
                  className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700"
                >
                  Under ₹
                  {maxPrice.toLocaleString(
                    "en-IN"
                  )}
                  <X size={12} />
                </button>
              )}
            </div>
          )}

          <ProductGrid
            products={filteredProducts}
            loading={loading}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            wishlistIds={wishlistIds}
            emptyTitle="No products matched"
            emptyDescription="Try another search, category or filter combination."
            emptyActionText="Reset filters"
            emptyActionLink="/shop"
          />
        </div>
      </div>

      {/* =====================================================
          MOBILE PRODUCT AREA
      ===================================================== */}

      <div className="lg:hidden">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-slate-950">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1
                ? "product"
                : "products"}
            </div>

            <div className="mt-0.5 text-[10px] text-slate-400">
              Curated for you
            </div>
          </div>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-1.5 text-[10px] font-bold text-[#635BFF]"
            >
              <RotateCcw size={12} />
              Reset
            </button>
          )}
        </div>

        <ProductGrid
          products={filteredProducts}
          loading={loading}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
          wishlistIds={wishlistIds}
          emptyTitle="No products matched"
          emptyDescription="Try another search or remove a filter."
          emptyActionText="Browse categories"
          emptyActionLink="/categories"
        />
      </div>

      {/* =====================================================
          MOBILE FILTER DRAWER
      ===================================================== */}

      {filterOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          {/* Backdrop */}

          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setFilterOpen(false)}
            className="absolute inset-0 bg-slate-950/35 backdrop-blur-sm"
          />

          {/* Drawer */}

          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[28px] bg-white shadow-2xl">
            {/* Handle */}

            <div className="flex justify-center pt-3">
              <span className="h-1.5 w-10 rounded-full bg-slate-200" />
            </div>

            {/* Header */}

            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <div className="font-display text-lg font-bold text-slate-950">
                  Filters
                </div>

                <div className="mt-0.5 text-[10px] text-slate-400">
                  Refine your search
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setFilterOpen(false)
                }
                className="st-icon-btn"
                aria-label="Close filters"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5">
              {/* Category */}

              <div>
                <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
                  Categories
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {categoryOptions.map(
                    (category) => (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() =>
                          handleCategoryChange(
                            category.id
                          )
                        }
                        className={`flex min-h-11 items-center justify-between rounded-xl border px-3 text-left ${
                          selectedCategory ===
                          category.id
                            ? "border-[#635BFF]/20 bg-[#eeedff] text-[#635BFF]"
                            : "border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        <span className="text-xs font-bold">
                          {category.name}
                        </span>

                        <span className="text-[9px] font-bold opacity-50">
                          {category.productCount}
                        </span>
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Price */}

              <div className="mt-7 border-t border-slate-100 pt-6">
                <div className="mb-3 flex items-center justify-between">
                  <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
                    Maximum price
                  </div>

                  <div className="text-sm font-bold text-slate-950">
                    ₹
                    {maxPrice.toLocaleString(
                      "en-IN"
                    )}
                  </div>
                </div>

                <input
                  type="range"
                  min="500"
                  max="50000"
                  step="500"
                  value={maxPrice}
                  onChange={(event) =>
                    setMaxPrice(
                      Number(event.target.value)
                    )
                  }
                  className="w-full accent-[#635BFF]"
                />

                <div className="mt-2 flex justify-between text-[9px] font-semibold text-slate-400">
                  <span>₹500</span>
                  <span>₹50,000</span>
                </div>
              </div>

              {/* Rating */}

              <div className="mt-7 border-t border-slate-100 pt-6">
                <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
                  Minimum rating
                </div>

                <div className="space-y-2">
                  {[4, 3, 2].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() =>
                        setMinRating(
                          minRating === rating
                            ? 0
                            : rating
                        )
                      }
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 ${
                        minRating === rating
                          ? "border-[#635BFF]/20 bg-[#eeedff]"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <Rating
                        value={rating}
                        size={14}
                        showValue={false}
                        showReviews={false}
                      />

                      <span
                        className={`text-xs font-bold ${
                          minRating === rating
                            ? "text-[#635BFF]"
                            : "text-slate-500"
                        }`}
                      >
                        {rating}+ stars
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}

              <div className="sticky bottom-0 mt-7 grid grid-cols-2 gap-2 bg-white pb-2 pt-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="st-btn-secondary"
                >
                  Reset
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFilterOpen(false)
                  }
                  className="st-btn-primary"
                >
                  Show {filteredProducts.length}{" "}
                  products
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          MOBILE BOTTOM SPACE
      ===================================================== */}

      <div className="h-4 lg:hidden" />
    </div>
  );
};

export default Shop;