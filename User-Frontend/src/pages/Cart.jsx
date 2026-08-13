import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  LockKeyhole,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";

import QuantitySelector from "../component/common/QuantitySelector";
import EmptyState from "../component/common/EmptyState";

import { useCart } from "../context/CartContext";

const Cart = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    deliveryFee,
    tax,
    total,
  } = useCart();

  const handleCheckout = () => {
    if (!cartItems.length) return;

    navigate("/checkout");
  };

  return (
    <div className="st-container pb-24 pt-5 sm:pt-8 lg:pb-20">
      {/* =====================================================
          BREADCRUMBS
      ===================================================== */}

      <div className="mb-5 flex items-center gap-1.5 text-[10px] font-semibold text-slate-400">
        <Link
          to="/"
          className="transition hover:text-slate-700"
        >
          Home
        </Link>

        <ChevronRight size={12} />

        <span className="text-slate-500">
          Cart
        </span>
      </div>

      {/* =====================================================
          EMPTY CART
      ===================================================== */}

      {cartItems.length === 0 ? (
        <div className="rounded-[28px] border border-slate-200 bg-white">
          <EmptyState
            type="cart"
            title="Your cart is waiting for something good"
            description="Explore ShopTech and add products you love. They'll stay here until you're ready."
            actionText="Start shopping"
            actionLink="/shop"
          />
        </div>
      ) : (
        <>
          {/* =================================================
              HEADER
          ================================================= */}

          <div className="mb-7">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eeedff] text-[#635BFF]">
                <ShoppingBag size={18} />
              </div>

              <div>
                <h1 className="font-display text-2xl font-bold tracking-[-0.04em] text-slate-950 sm:text-3xl">
                  Your cart
                </h1>

                <p className="mt-0.5 text-xs font-medium text-slate-400">
                  {cartItems.length}{" "}
                  {cartItems.length === 1
                    ? "product"
                    : "products"}{" "}
                  · Review before checkout
                </p>
              </div>
            </div>
          </div>

          {/* =================================================
              MAIN GRID
          ================================================= */}

          <div className="grid gap-5 lg:grid-cols-[1fr_380px] lg:items-start lg:gap-8">
            {/* =================================================
                CART ITEMS
            ================================================= */}

            <div className="space-y-3">
              {cartItems.map((item) => {
                const itemPrice = Number(
                  item.productPrice || 0
                );

                const itemOldPrice = Number(
                  item.oldPrice || itemPrice
                );

                const itemTotal =
                  itemPrice * item.quantity;

                const itemSavings = Math.max(
                  0,
                  (itemOldPrice - itemPrice) *
                    item.quantity
                );

                return (
                  <article
                    key={item.id}
                    className="rounded-[22px] border border-slate-200 bg-white p-3 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-4"
                  >
                    <div className="flex gap-3 sm:gap-5">
                      {/* Image */}

                      <Link
                        to={`/product/${item.id}`}
                        className="st-product-image h-[108px] w-[108px] shrink-0 overflow-hidden rounded-2xl sm:h-[140px] sm:w-[140px]"
                      >
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="h-full w-full object-contain p-3"
                        />
                      </Link>

                      {/* Information */}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            {item.brand && (
                              <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                                {item.brand}
                              </div>
                            )}

                            <Link
                              to={`/product/${item.id}`}
                              className="mt-1 block"
                            >
                              <h2 className="line-clamp-2 font-display text-sm font-bold leading-5 tracking-[-0.02em] text-slate-900 transition hover:text-[#635BFF] sm:text-base">
                                {item.productName}
                              </h2>
                            </Link>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(
                                item.id
                              )
                            }
                            aria-label={`Remove ${item.productName}`}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-500"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        {/* Price */}

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span className="font-display text-lg font-bold tracking-[-0.03em] text-slate-950">
                            ₹
                            {itemPrice.toLocaleString(
                              "en-IN"
                            )}
                          </span>

                          {itemOldPrice >
                            itemPrice && (
                            <span className="text-[11px] font-medium text-slate-400 line-through">
                              ₹
                              {itemOldPrice.toLocaleString(
                                "en-IN"
                              )}
                            </span>
                          )}
                        </div>

                        {/* Savings */}

                        {itemSavings > 0 && (
                          <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                            <Tag size={11} />
                            You save ₹
                            {itemSavings.toLocaleString(
                              "en-IN"
                            )}
                          </div>
                        )}

                        {/* Bottom row */}

                        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                          <QuantitySelector
                            value={item.quantity}
                            onChange={(value) =>
                              updateQuantity(
                                item.id,
                                value
                              )
                            }
                            min={1}
                            max={Math.max(
                              Number(
                                item.stock || 1
                              ),
                              1
                            )}
                            size="sm"
                          />

                          <div className="text-right">
                            <div className="text-[9px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                              Item total
                            </div>

                            <div className="font-display text-base font-bold text-slate-950 sm:text-lg">
                              ₹
                              {itemTotal.toLocaleString(
                                "en-IN"
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* =================================================
                ORDER SUMMARY
            ================================================= */}

            <aside className="lg:sticky lg:top-24">
              <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_3px_15px_rgba(16,24,40,0.05)] sm:p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold tracking-[-0.025em] text-slate-950">
                    Order summary
                  </h2>

                  <span className="text-[10px] font-bold text-slate-400">
                    {cartItems.reduce(
                      (sum, item) =>
                        sum +
                        Number(
                          item.quantity || 0
                        ),
                      0
                    )}{" "}
                    items
                  </span>
                </div>

                {/* Pricing */}

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">
                      Subtotal
                    </span>

                    <span className="font-semibold text-slate-900">
                      ₹
                      {subtotal.toLocaleString(
                        "en-IN"
                      )}
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-emerald-600">
                        Product discount
                      </span>

                      <span className="font-semibold text-emerald-600">
                        -₹
                        {discount.toLocaleString(
                          "en-IN"
                        )}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">
                      Delivery
                    </span>

                    <span
                      className={
                        deliveryFee === 0
                          ? "font-semibold text-emerald-600"
                          : "font-semibold text-slate-900"
                      }
                    >
                      {deliveryFee === 0
                        ? "FREE"
                        : `₹${deliveryFee.toLocaleString(
                            "en-IN"
                          )}`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">
                      Estimated tax
                    </span>

                    <span className="font-semibold text-slate-900">
                      ₹
                      {tax.toLocaleString(
                        "en-IN"
                      )}
                    </span>
                  </div>
                </div>

                {/* Free delivery message */}

                {deliveryFee > 0 && (
                  <div className="mt-5 rounded-xl bg-[#eeedff] px-3 py-3 text-[10px] font-semibold leading-5 text-[#635BFF]">
                    Add ₹
                    {Math.max(
                      0,
                      999 - subtotal
                    ).toLocaleString(
                      "en-IN"
                    )}{" "}
                    more to unlock free delivery.
                  </div>
                )}

                {deliveryFee === 0 && (
                  <div className="mt-5 rounded-xl bg-emerald-50 px-3 py-3 text-[10px] font-semibold leading-5 text-emerald-700">
                    Nice. You've unlocked free delivery on this order.
                  </div>
                )}

                {/* Divider */}

                <div className="my-5 border-t border-slate-100" />

                {/* Total */}

                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                      Total
                    </div>

                    <div className="mt-1 font-display text-2xl font-bold tracking-[-0.04em] text-slate-950">
                      ₹
                      {total.toLocaleString(
                        "en-IN"
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 px-3 py-2 text-right">
                    <div className="text-[9px] font-semibold text-slate-400">
                      You save
                    </div>

                    <div className="text-xs font-bold text-emerald-600">
                      ₹
                      {discount.toLocaleString(
                        "en-IN"
                      )}
                    </div>
                  </div>
                </div>

                {/* Checkout */}

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-[#635BFF]"
                >
                  Proceed to checkout
                  <ArrowRight size={16} />
                </button>

                <Link
                  to="/shop"
                  className="mt-2 flex min-h-11 w-full items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  Continue shopping
                </Link>

                {/* Security */}

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <div className="flex items-center gap-2">
                    <LockKeyhole
                      size={14}
                      className="text-emerald-600"
                    />

                    <span className="text-[10px] font-bold text-slate-700">
                      Secure checkout
                    </span>
                  </div>

                  <p className="mt-1.5 text-[9px] leading-5 text-slate-400">
                    Your payment and account information are protected.
                  </p>
                </div>
              </div>

              {/* =================================================
                  TRUST CARD
              ================================================= */}

              <div className="mt-3 rounded-[22px] border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <ShieldCheck size={17} />
                  </div>

                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      Shop with confidence
                    </div>

                    <div className="mt-0.5 text-[10px] text-slate-400">
                      Secure payments · Easy returns
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </>
      )}

      {/* =====================================================
          MOBILE CHECKOUT BAR
      ===================================================== */}

      {cartItems.length > 0 && (
        <div className="fixed bottom-[66px] left-0 right-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-xl items-center gap-3">
            <div className="min-w-0 flex-1">
              <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">
                Total
              </div>

              <div className="font-display text-lg font-bold text-slate-950">
                ₹
                {total.toLocaleString(
                  "en-IN"
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="flex min-h-11 flex-[1.4] items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-bold text-white active:scale-[0.98]"
            >
              Checkout
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;