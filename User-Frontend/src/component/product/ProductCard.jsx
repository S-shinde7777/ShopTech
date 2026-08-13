import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  ArrowUpRight,
  Check,
} from "lucide-react";
import Rating from "../common/Rating";

const ProductCard = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
}) => {
  if (!product) return null;

  const {
    id,
    productName,
    productImage,
    productPrice,
    oldPrice,
    discount,
    rating,
    reviews,
    stock,
    badge,
    brand,
  } = product;

  const productPath = `/product/${id}`;

  const formattedPrice = Number(productPrice || 0).toLocaleString("en-IN");

  const formattedOldPrice =
    oldPrice !== undefined && oldPrice !== null
      ? Number(oldPrice).toLocaleString("en-IN")
      : null;

  const isOutOfStock = Number(stock) <= 0;
  const isLowStock = Number(stock) > 0 && Number(stock) <= 5;

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (isOutOfStock) return;

    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const handleWishlist = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (onToggleWishlist) {
      onToggleWishlist(product);
    }
  };

  return (
    <article className="group relative min-w-0">
      <div className="relative overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_2px_12px_rgba(16,24,40,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(16,24,40,0.10)]">
        {/* ===================================================
            IMAGE
        =================================================== */}

        <Link
          to={productPath}
          className="block"
        >
          <div className="st-product-image relative aspect-[0.92] overflow-hidden">
            <img
              src={productImage}
              alt={productName}
              loading="lazy"
              className="h-full w-full object-contain p-5 sm:p-7"
            />

            {/* Top badges */}

            <div className="absolute left-3 top-3 flex max-w-[65%] flex-wrap gap-1.5">
              {badge && (
                <span className="st-badge st-badge-primary bg-white/90 shadow-sm backdrop-blur">
                  {badge}
                </span>
              )}

              {discount > 0 && (
                <span className="st-badge bg-slate-950 text-white shadow-sm">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Wishlist */}

            <button
              type="button"
              onClick={handleWishlist}
              aria-label={
                isWishlisted
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl border bg-white/90 backdrop-blur transition ${
                isWishlisted
                  ? "border-rose-100 bg-rose-50 text-rose-500"
                  : "border-white/70 text-slate-500 hover:border-slate-200 hover:bg-white hover:text-rose-500"
              }`}
            >
              <Heart
                size={17}
                fill={isWishlisted ? "currentColor" : "none"}
              />
            </button>

            {/* Desktop quick action */}

            <div className="absolute bottom-3 left-3 right-3 hidden translate-y-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:block">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold shadow-lg backdrop-blur transition ${
                  isOutOfStock
                    ? "cursor-not-allowed bg-slate-100 text-slate-400"
                    : "bg-slate-950/95 text-white hover:bg-[#635BFF]"
                }`}
              >
                <ShoppingBag size={16} />

                {isOutOfStock
                  ? "Out of stock"
                  : "Add to cart"}
              </button>
            </div>
          </div>
        </Link>

        {/* ===================================================
            PRODUCT INFO
        =================================================== */}

        <div className="p-4 sm:p-5">
          {/* Brand */}

          {brand && (
            <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
              {brand}
            </div>
          )}

          {/* Product name */}

          <Link
            to={productPath}
            className="block"
          >
            <h3 className="line-clamp-2 min-h-[40px] font-display text-[15px] font-semibold leading-5 tracking-[-0.015em] text-slate-900 transition group-hover:text-[#635BFF] sm:text-base">
              {productName}
            </h3>
          </Link>

          {/* Rating */}

          <div className="mt-3">
            <Rating
              value={rating}
              reviews={reviews}
              size={13}
            />
          </div>

          {/* Price */}

          <div className="mt-4 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-display text-lg font-bold tracking-[-0.03em] text-slate-950 sm:text-xl">
                  ₹{formattedPrice}
                </span>

                {formattedOldPrice && (
                  <span className="text-xs font-medium text-slate-400 line-through sm:text-sm">
                    ₹{formattedOldPrice}
                  </span>
                )}
              </div>

              {isLowStock && (
                <div className="mt-1 text-[10px] font-bold text-amber-600">
                  Only {stock} left
                </div>
              )}

              {!isOutOfStock && !isLowStock && (
                <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                  <Check size={11} strokeWidth={2.5} />
                  In stock
                </div>
              )}

              {isOutOfStock && (
                <div className="mt-1 text-[10px] font-bold text-rose-500">
                  Currently unavailable
                </div>
              )}
            </div>

            {/* Mobile add button */}

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              aria-label="Add to cart"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition sm:hidden ${
                isOutOfStock
                  ? "cursor-not-allowed bg-slate-100 text-slate-300"
                  : "bg-[#635BFF] text-white active:scale-95"
              }`}
            >
              <ShoppingBag size={17} />
            </button>

            {/* Details arrow on larger screens */}

            <Link
              to={productPath}
              aria-label={`View ${productName}`}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-400 transition hover:border-[#635BFF]/20 hover:bg-[#eeedff] hover:text-[#635BFF] sm:flex"
            >
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;