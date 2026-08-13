import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import EmptyState from "../component/common/EmptyState";
import Rating from "../component/common/Rating";

import { useCart } from "../context/CartContext";
import {
  useWishlist,
} from "../context/WishlistContext";

const Wishlist = () => {
  const {
    wishlistItems,
    removeFromWishlist,
    clearWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    if (!product || Number(product.stock || 0) <= 0) {
      return;
    }

    addToCart(product, 1);
  };

  return (
    <div className="st-container pb-20 pt-5 sm:pt-8">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
              <Heart
                size={18}
                fill="currentColor"
              />
            </div>

            <div>
              <h1 className="font-display text-2xl font-bold tracking-[-0.04em] text-slate-950 sm:text-3xl">
                Your wishlist
              </h1>

              <p className="mt-0.5 text-xs font-medium text-slate-400">
                Save products you love and come back to them anytime.
              </p>
            </div>
          </div>
        </div>

        {wishlistItems.length > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="flex min-h-10 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-500 transition hover:border-rose-100 hover:bg-rose-50 hover:text-rose-500"
          >
            <Trash2 size={14} />
            Clear wishlist
          </button>
        )}
      </div>

      {/* =====================================================
          EMPTY STATE
      ===================================================== */}

      {wishlistItems.length === 0 ? (
        <div className="rounded-[28px] border border-slate-200 bg-white">
          <EmptyState
            type="wishlist"
            title="Your wishlist is empty"
            description="Save products you love and keep all your future favorites in one place."
            actionText="Explore products"
            actionLink="/shop"
          />
        </div>
      ) : (
        <>
          {/* =================================================
              SUMMARY
          ================================================= */}

          <div className="mb-5 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <div>
              <div className="text-sm font-bold text-slate-950">
                {wishlistItems.length}{" "}
                {wishlistItems.length === 1
                  ? "saved item"
                  : "saved items"}
              </div>

              <div className="mt-0.5 text-[10px] font-medium text-slate-400">
                Your personal collection
              </div>
            </div>

            <Link
              to="/shop"
              className="group flex items-center gap-1.5 text-[10px] font-bold text-[#635BFF]"
            >
              Keep browsing
              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* =================================================
              PRODUCT GRID
          ================================================= */}

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {wishlistItems.map((product) => {
              const price = Number(
                product.productPrice || 0
              );

              const oldPrice = Number(
                product.oldPrice || price
              );

              const stock = Number(
                product.stock || 0
              );

              const outOfStock = stock <= 0;

              return (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_2px_12px_rgba(16,24,40,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(16,24,40,0.09)]"
                >
                  {/* =================================================
                      IMAGE
                  ================================================= */}

                  <div className="relative">
                    <Link
                      to={`/product/${product.id}`}
                      className="st-product-image block aspect-square overflow-hidden"
                    >
                      <img
                        src={product.productImage}
                        alt={product.productName}
                        loading="lazy"
                        className="h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105 sm:p-7"
                      />
                    </Link>

                    {/* Remove */}

                    <button
                      type="button"
                      onClick={() =>
                        removeFromWishlist(
                          product.id
                        )
                      }
                      aria-label={`Remove ${product.productName} from wishlist`}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-400 backdrop-blur transition hover:border-rose-100 hover:bg-rose-50 hover:text-rose-500"
                    >
                      <Heart
                        size={16}
                        fill="currentColor"
                      />
                    </button>

                    {/* Discount */}

                    {product.discount > 0 && (
                      <span className="absolute left-3 top-3 rounded-full bg-slate-950 px-2.5 py-1.5 text-[9px] font-bold text-white">
                        -{product.discount}%
                      </span>
                    )}
                  </div>

                  {/* =================================================
                      INFO
                  ================================================= */}

                  <div className="p-4">
                    {product.brand && (
                      <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                        {product.brand}
                      </div>
                    )}

                    <Link
                      to={`/product/${product.id}`}
                    >
                      <h2 className="line-clamp-2 min-h-[40px] font-display text-sm font-bold leading-5 tracking-[-0.02em] text-slate-900 transition hover:text-[#635BFF]">
                        {product.productName}
                      </h2>
                    </Link>

                    <div className="mt-3">
                      <Rating
                        value={product.rating}
                        reviews={product.reviews}
                        size={12}
                      />
                    </div>

                    {/* Price */}

                    <div className="mt-4">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-display text-lg font-bold tracking-[-0.03em] text-slate-950">
                          ₹
                          {price.toLocaleString(
                            "en-IN"
                          )}
                        </span>

                        {oldPrice > price && (
                          <span className="text-[10px] font-medium text-slate-400 line-through">
                            ₹
                            {oldPrice.toLocaleString(
                              "en-IN"
                            )}
                          </span>
                        )}
                      </div>

                      <div className="mt-1">
                        {outOfStock ? (
                          <span className="text-[9px] font-bold text-rose-500">
                            Out of stock
                          </span>
                        ) : (
                          <span className="text-[9px] font-bold text-emerald-600">
                            In stock
                          </span>
                        )}
                      </div>
                    </div>

                    {/* =================================================
                        ACTION
                    ================================================= */}

                    <button
                      type="button"
                      onClick={() =>
                        handleAddToCart(
                          product
                        )
                      }
                      disabled={outOfStock}
                      className={`mt-4 flex min-h-10 w-full items-center justify-center gap-2 rounded-xl text-xs font-bold transition ${
                        outOfStock
                          ? "cursor-not-allowed bg-slate-100 text-slate-300"
                          : "bg-slate-950 text-white hover:bg-[#635BFF]"
                      }`}
                    >
                      <ShoppingBag size={14} />

                      {outOfStock
                        ? "Unavailable"
                        : "Add to cart"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* =====================================================
          BOTTOM DISCOVERY CTA
      ===================================================== */}

      {wishlistItems.length > 0 && (
        <div className="mt-8 overflow-hidden rounded-[24px] bg-[#eeedff] p-5 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-display text-lg font-bold tracking-[-0.03em] text-slate-950 sm:text-xl">
                Still looking for something else?
              </div>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Discover more products and keep building your collection.
              </p>
            </div>

            <Link
              to="/shop"
              className="st-btn-primary w-fit"
            >
              Explore shop
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wishlist;