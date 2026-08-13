import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Heart,
  MapPin,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";

import { fetchProducts, normalizeProduct } from "../utils/backendAdapter";

import ProductGallery from "../component/product/ProductGallery";
import ProductGrid from "../component/product/ProductGrid";
import Rating from "../component/common/Rating";
import QuantitySelector from "../component/common/QuantitySelector";
import SectionHeader from "../component/common/SectionHeader";
import EmptyState from "../component/common/EmptyState";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const ProductDetails = () => {
  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] =
    useState("description");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  const {
    wishlistIds,
    toggleWishlist,
  } = useWishlist();

  useEffect(() => {
    const loadProductData = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data.map((product, index) => normalizeProduct(product, index)));
      } catch (error) {
        console.error("Failed to load product details:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProductData();
  }, []);

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  /* =========================================================
     RELATED PRODUCTS
  ========================================================= */

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return products
      .filter(
        (item) =>
          item.id !== product.id &&
          item.CategoriesId === product.CategoriesId
      )
      .slice(0, 4);
  }, [product]);

  /* =========================================================
     PRODUCT NOT FOUND
  ========================================================= */

  if (loading) {
    return (
      <div className="st-container py-10 md:py-16">
        <div className="rounded-[26px] border border-slate-200 bg-white p-10 text-center text-slate-500">
          Loading product...
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="st-container py-10 md:py-16">
        <EmptyState
          type="search"
          title="Product not found"
          description="This product may have been removed or the link may be incorrect."
          actionText="Back to shop"
          actionLink="/shop"
        />
      </div>
    );
  }

  /* =========================================================
     VALUES
  ========================================================= */

  const price = Number(
    product.productPrice || 0
  );

  const oldPrice =
    product.oldPrice !== undefined
      ? Number(product.oldPrice)
      : null;

  const stock = Number(product.stock || 0);

  const isOutOfStock = stock <= 0;
  const isLowStock = stock > 0 && stock <= 5;

  const discount =
    oldPrice && oldPrice > price
      ? Math.round(
          ((oldPrice - price) / oldPrice) * 100
        )
      : Number(product.discount || 0);

  const totalPrice = price * quantity;

  const isWishlisted = wishlistIds.includes(
    product.id
  );

  /* =========================================================
     ACTIONS
  ========================================================= */

  const handleAddToCart = () => {
    if (isOutOfStock) return;

    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;

    addToCart(product, quantity);

    window.location.href = "/checkout";
  };

  const handleWishlist = () => {
    toggleWishlist(product);
  };

  return (
    <div className="overflow-hidden">
      {/* =====================================================
          BREADCRUMBS
      ===================================================== */}

      <div className="st-container pt-5 sm:pt-7">
        <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-[10px] font-semibold text-slate-400 scrollbar-hide">
          <Link
            to="/"
            className="transition hover:text-slate-700"
          >
            Home
          </Link>

          <ChevronRight size={12} />

          <Link
            to="/shop"
            className="transition hover:text-slate-700"
          >
            Shop
          </Link>

          <ChevronRight size={12} />

          <Link
            to={`/shop?category=${product.CategoriesId}`}
            className="transition hover:text-slate-700"
          >
            {product.categoryName}
          </Link>

          <ChevronRight size={12} />

          <span className="max-w-[180px] truncate text-slate-500">
            {product.productName}
          </span>
        </div>
      </div>

      {/* =====================================================
          PRODUCT MAIN
      ===================================================== */}

      <section className="st-container py-5 sm:py-8 lg:py-10">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-14">
          {/* =================================================
              GALLERY
          ================================================= */}

          <div>
            <ProductGallery product={product} />
          </div>

          {/* =================================================
              PRODUCT INFORMATION
          ================================================= */}

          <div className="lg:pt-2">
            {/* Brand */}

            {product.brand && (
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#635BFF]">
                {product.brand}
              </div>
            )}

            {/* Product title */}

            <h1 className="mt-2 font-display text-[30px] font-bold leading-[1.02] tracking-[-0.045em] text-slate-950 sm:text-[38px] lg:text-[44px]">
              {product.productName}
            </h1>

            {/* Rating */}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Rating
                value={product.rating}
                reviews={product.reviews}
                size={15}
              />

              {product.reviews > 0 && (
                <span className="text-xs font-semibold text-slate-400">
                  Customer reviews
                </span>
              )}
            </div>

            {/* Price */}

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-end gap-3">
                <span className="font-display text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-4xl">
                  ₹{price.toLocaleString("en-IN")}
                </span>

                {oldPrice && oldPrice > price && (
                  <span className="pb-1 text-sm font-medium text-slate-400 line-through sm:text-base">
                    ₹{oldPrice.toLocaleString("en-IN")}
                  </span>
                )}

                {discount > 0 && (
                  <span className="st-badge st-badge-success mb-1">
                    {discount}% OFF
                  </span>
                )}
              </div>

              {oldPrice && oldPrice > price && (
                <p className="mt-2 text-xs font-medium text-emerald-600">
                  You save ₹
                  {(oldPrice - price).toLocaleString(
                    "en-IN"
                  )}{" "}
                  on this product.
                </p>
              )}

              <p className="mt-3 text-[10px] font-medium text-slate-400">
                Inclusive of all applicable taxes.
              </p>
            </div>

            {/* =================================================
                STOCK
            ================================================= */}

            <div className="mt-5">
              {isOutOfStock ? (
                <div className="flex items-center gap-2 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3">
                  <XCircle
                    size={17}
                    className="text-rose-500"
                  />

                  <div>
                    <div className="text-xs font-bold text-rose-700">
                      Currently unavailable
                    </div>

                    <div className="mt-0.5 text-[10px] text-rose-500">
                      We'll let you know when this product is back.
                    </div>
                  </div>
                </div>
              ) : isLowStock ? (
                <div className="flex items-center gap-2 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3">
                  <PackageCheck
                    size={17}
                    className="text-amber-600"
                  />

                  <div>
                    <div className="text-xs font-bold text-amber-700">
                      Only {stock} left in stock
                    </div>

                    <div className="mt-0.5 text-[10px] text-amber-600">
                      Order soon before it's gone.
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3">
                  <Check
                    size={17}
                    className="text-emerald-600"
                    strokeWidth={2.5}
                  />

                  <div>
                    <div className="text-xs font-bold text-emerald-700">
                      In stock and ready to ship
                    </div>

                    <div className="mt-0.5 text-[10px] text-emerald-600">
                      Available for immediate purchase.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* =================================================
                DESCRIPTION
            ================================================= */}

            <div className="mt-6">
              <p className="text-sm leading-7 text-slate-500">
                {product.productDescription}
              </p>
            </div>

            {/* =================================================
                DELIVERY
            ================================================= */}

            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Truck size={17} />
                </div>

                <div className="mt-3 text-xs font-bold text-slate-900">
                  Fast delivery
                </div>

                <div className="mt-1 text-[10px] leading-5 text-slate-400">
                  Estimated delivery in 2–5 business days.
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ShieldCheck size={17} />
                </div>

                <div className="mt-3 text-xs font-bold text-slate-900">
                  Secure purchase
                </div>

                <div className="mt-1 text-[10px] leading-5 text-slate-400">
                  Protected checkout and secure payment.
                </div>
              </div>
            </div>

            {/* =================================================
                DELIVERY CHECK
            ================================================= */}

            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <MapPin
                  size={16}
                  className="text-[#635BFF]"
                />

                Check delivery availability
              </div>

              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  placeholder="Enter pincode"
                  maxLength={6}
                  className="st-input min-h-11"
                />

                <button
                  type="button"
                  className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
                >
                  Check
                </button>
              </div>
            </div>

            {/* =================================================
                QUANTITY + WISHLIST
            ================================================= */}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
                min={1}
                max={Math.max(stock, 1)}
                disabled={isOutOfStock}
              />

              <button
                type="button"
                onClick={handleWishlist}
                className={`flex h-11 items-center gap-2 rounded-xl border px-4 text-xs font-bold transition ${
                  isWishlisted
                    ? "border-rose-100 bg-rose-50 text-rose-500"
                    : "border-slate-200 bg-white text-slate-600 hover:border-rose-100 hover:text-rose-500"
                }`}
              >
                <Heart
                  size={16}
                  fill={
                    isWishlisted
                      ? "currentColor"
                      : "none"
                  }
                />

                <span className="hidden sm:inline">
                  {isWishlisted
                    ? "Saved"
                    : "Wishlist"}
                </span>
              </button>
            </div>

            {/* =================================================
                PURCHASE ACTIONS
            ================================================= */}

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`st-btn-primary min-h-12 ${
                  isOutOfStock
                    ? "cursor-not-allowed opacity-40"
                    : ""
                }`}
              >
                <ShoppingBag size={17} />

                {isOutOfStock
                  ? "Out of stock"
                  : `Add to cart`}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={isOutOfStock}
                className={`flex min-h-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-[#635BFF] ${
                  isOutOfStock
                    ? "cursor-not-allowed opacity-40"
                    : ""
                }`}
              >
                Buy now
              </button>
            </div>

            {/* Selected total */}

            {!isOutOfStock && (
              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <span className="text-[10px] font-semibold text-slate-400">
                  {quantity}{" "}
                  {quantity === 1
                    ? "item"
                    : "items"}{" "}
                  selected
                </span>

                <span className="text-sm font-bold text-slate-950">
                  ₹
                  {totalPrice.toLocaleString(
                    "en-IN"
                  )}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================
          PRODUCT INFORMATION TABS
      ===================================================== */}

      <section className="st-container pb-12">
        <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white">
          {/* Tabs */}

          <div className="flex overflow-x-auto border-b border-slate-100 scrollbar-hide">
            {[
              {
                id: "description",
                label: "Description",
              },
              {
                id: "shipping",
                label: "Shipping & returns",
              },
              {
                id: "reviews",
                label: "Reviews",
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setActiveTab(tab.id)
                }
                className={`relative min-h-12 shrink-0 px-5 text-xs font-bold transition sm:px-6 ${
                  activeTab === tab.id
                    ? "text-[#635BFF]"
                    : "text-slate-400 hover:text-slate-700"
                }`}
              >
                {tab.label}

                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-[#635BFF]" />
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}

          <div className="p-5 sm:p-7 lg:p-9">
            {activeTab === "description" && (
              <div className="max-w-3xl">
                <h2 className="font-display text-xl font-bold tracking-[-0.03em] text-slate-950">
                  About this product
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {product.productDescription}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                      Brand
                    </div>

                    <div className="mt-1 text-sm font-bold text-slate-900">
                      {product.brand ||
                        "ShopTech"}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                      Category
                    </div>

                    <div className="mt-1 text-sm font-bold text-slate-900">
                      {product.categoryName}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Truck size={18} />
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-slate-950">
                    Delivery
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    Standard delivery usually takes 2–5 business days.
                  </p>
                </div>

                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <RotateCcwIcon />
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-slate-950">
                    Returns
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    Return eligibility and refund rules will be shown
                    based on your order.
                  </p>
                </div>

                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <ShieldCheck size={18} />
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-slate-950">
                    Protection
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    Secure payment and protected checkout experience.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="font-display text-4xl font-bold tracking-[-0.05em] text-slate-950">
                    {Number(
                      product.rating || 0
                    ).toFixed(1)}
                  </div>

                  <div>
                    <Rating
                      value={product.rating}
                      reviews={product.reviews}
                      size={16}
                    />

                    <div className="mt-1 text-[10px] font-medium text-slate-400">
                      Based on verified customer feedback.
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-2">
                    <Check
                      size={15}
                      className="text-emerald-600"
                    />

                    <span className="text-xs font-bold text-slate-700">
                      Verified purchase reviews will appear here.
                    </span>
                  </div>

                  <p className="mt-2 text-[11px] leading-5 text-slate-400">
                    Once the backend review system is connected, customers
                    will be able to submit and view product-specific reviews.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================
          RELATED PRODUCTS
      ===================================================== */}

      {relatedProducts.length > 0 && (
        <section className="st-container pb-20">
          <SectionHeader
            eyebrow="You may also like"
            title="More from this category"
            description="Keep exploring products that match what you're looking at."
            actionText="View all"
            actionLink={`/shop?category=${product.CategoriesId}`}
          />

          <ProductGrid
            products={relatedProducts}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            wishlistIds={wishlistIds}
          />
        </section>
      )}
    </div>
  );
};

/* =========================================================
   SMALL LOCAL ICON
========================================================= */

const RotateCcwIcon = () => {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </svg>
  );
};

export default ProductDetails;