import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  CreditCard,
  LockKeyhole,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Smartphone,
  Truck,
  WalletCards,
} from "lucide-react";

import EmptyState from "../component/common/EmptyState";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    subtotal,
    discount,
    deliveryFee: contextDeliveryFee,
    tax,
    total: contextTotal,
    clearCart,
  } = useCart();

  /* =========================================================
     FORM STATE
  ========================================================= */

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [deliveryMethod, setDeliveryMethod] =
    useState("standard");

  const [paymentMethod, setPaymentMethod] =
    useState("cod");

  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] =
    useState(false);

  const [formError, setFormError] =
    useState("");

  const [placingOrder, setPlacingOrder] =
    useState(false);

  /* =========================================================
     DELIVERY PRICING
  ========================================================= */

  const deliveryCharge = useMemo(() => {
    if (deliveryMethod === "express") {
      return subtotal >= 1999 ? 99 : 149;
    }

    return contextDeliveryFee;
  }, [
    deliveryMethod,
    subtotal,
    contextDeliveryFee,
  ]);

  /* =========================================================
     COUPON
  ========================================================= */

  const couponDiscount = couponApplied
    ? Math.min(
        Math.round(subtotal * 0.1),
        500
      )
    : 0;

  const finalTotal = Math.max(
    0,
    subtotal -
      couponDiscount +
      deliveryCharge +
      tax
  );

  /* =========================================================
     HANDLERS
  ========================================================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setFormError("");
  };

  const applyCoupon = () => {
    const normalizedCoupon =
      coupon.trim().toUpperCase();

    if (
      normalizedCoupon === "SHOP10" &&
      subtotal > 0
    ) {
      setCouponApplied(true);
    } else {
      setCouponApplied(false);
      setFormError(
        "That coupon is not valid. Try SHOP10 for the demo."
      );
    }
  };

  const validateForm = () => {
    const requiredFields = [
      "fullName",
      "phone",
      "email",
      "address",
      "city",
      "state",
      "pincode",
    ];

    const missingField = requiredFields.find(
      (field) => !formData[field].trim()
    );

    if (missingField) {
      setFormError(
        "Please fill in all shipping details before placing the order."
      );

      return false;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setFormError(
        "Please enter a valid 10-digit phone number."
      );

      return false;
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      setFormError(
        "Please enter a valid 6-digit pincode."
      );

      return false;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      setFormError(
        "Please enter a valid email address."
      );

      return false;
    }

    return true;
  };

  const handlePlaceOrder = async () => {
    if (!cartItems.length) return;

    const isValid = validateForm();

    if (!isValid) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    /*
      Temporary demo flow.

      Later this function will call:

      POST /api/orders

      and the backend will calculate the final amount
      independently before creating the order.
    */

    setPlacingOrder(true);
    setFormError("");

    await new Promise((resolve) =>
      setTimeout(resolve, 900)
    );

    const demoOrderId = `ST-${Date.now()
      .toString()
      .slice(-8)}`;

    clearCart();

    navigate(
      `/orders?success=${demoOrderId}`
    );
  };

  /* =========================================================
     EMPTY CART
  ========================================================= */

  if (!cartItems.length) {
    return (
      <div className="st-container py-10 sm:py-16">
        <div className="rounded-[28px] border border-slate-200 bg-white">
          <EmptyState
            type="cart"
            title="Your cart is empty"
            description="Add something to your cart before heading to checkout."
            actionText="Continue shopping"
            actionLink="/shop"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="st-container pb-28 pt-5 sm:pt-8 lg:pb-20">
      {/* =====================================================
          BREADCRUMBS / HEADER
      ===================================================== */}

      <div className="mb-6 flex items-center gap-1.5 text-[10px] font-semibold text-slate-400">
        <Link
          to="/"
          className="hover:text-slate-700"
        >
          Home
        </Link>

        <ChevronRight size={12} />

        <Link
          to="/cart"
          className="hover:text-slate-700"
        >
          Cart
        </Link>

        <ChevronRight size={12} />

        <span className="text-slate-500">
          Checkout
        </span>
      </div>

      <div className="mb-7">
        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            aria-label="Back to cart"
            className="st-icon-btn"
          >
            <ArrowLeft size={17} />
          </Link>

          <div>
            <h1 className="font-display text-2xl font-bold tracking-[-0.04em] text-slate-950 sm:text-3xl">
              Checkout
            </h1>

            <p className="mt-0.5 text-xs font-medium text-slate-400">
              Complete your details and place your order securely.
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          ERROR MESSAGE
      ===================================================== */}

      {formError && (
        <div className="mb-5 rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs font-semibold leading-5 text-rose-700">
          {formError}
        </div>
      )}

      {/* =====================================================
          MAIN GRID
      ===================================================== */}

      <div className="grid gap-5 lg:grid-cols-[1fr_380px] lg:gap-8">
        {/* ===================================================
            LEFT
        =================================================== */}

        <div className="space-y-4">
          {/* =================================================
              SHIPPING ADDRESS
          ================================================= */}

          <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-6">
            <CheckoutSectionHeader
              number="01"
              icon={MapPin}
              title="Shipping address"
              description="Where should we deliver your order?"
            />

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <InputField
                label="Full name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />

              <InputField
                label="Phone number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                type="tel"
                maxLength={10}
              />

              <InputField
                label="Email address"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                type="email"
              />

              <InputField
                label="Pincode"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="6-digit pincode"
                maxLength={6}
              />

              <div className="sm:col-span-2">
                <InputField
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="House no., street, area..."
                  textarea
                />
              </div>

              <InputField
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Your city"
              />

              <InputField
                label="State"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Your state"
              />
            </div>
          </section>

          {/* =================================================
              DELIVERY
          ================================================= */}

          <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-6">
            <CheckoutSectionHeader
              number="02"
              icon={Truck}
              title="Delivery method"
              description="Choose how quickly you want your order."
            />

            <div className="mt-6 space-y-2">
              <DeliveryOption
                value="standard"
                selected={deliveryMethod}
                onChange={setDeliveryMethod}
                icon={Truck}
                title="Standard delivery"
                description="Usually arrives in 2–5 business days"
                price={
                  contextDeliveryFee === 0
                    ? "FREE"
                    : `₹${contextDeliveryFee.toLocaleString(
                        "en-IN"
                      )}`
                }
              />

              <DeliveryOption
                value="express"
                selected={deliveryMethod}
                onChange={setDeliveryMethod}
                icon={PackageCheck}
                title="Express delivery"
                description="Faster delivery on eligible locations"
                price={`₹${deliveryCharge.toLocaleString(
                  "en-IN"
                )}`}
              />
            </div>
          </section>

          {/* =================================================
              PAYMENT
          ================================================= */}

          <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-6">
            <CheckoutSectionHeader
              number="03"
              icon={CreditCard}
              title="Payment method"
              description="Choose how you would like to pay."
            />

            <div className="mt-6 space-y-2">
              <PaymentOption
                value="cod"
                selected={paymentMethod}
                onChange={setPaymentMethod}
                icon={WalletCards}
                title="Cash on delivery"
                description="Pay when your order arrives"
              />

              <PaymentOption
                value="card"
                selected={paymentMethod}
                onChange={setPaymentMethod}
                icon={CreditCard}
                title="Credit / Debit card"
                description="Secure online card payment"
                disabled
                badge="Coming soon"
              />

              <PaymentOption
                value="upi"
                selected={paymentMethod}
                onChange={setPaymentMethod}
                icon={Smartphone}
                title="UPI"
                description="Pay using your UPI app"
                disabled
                badge="Coming soon"
              />
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-3">
              <LockKeyhole
                size={14}
                className="text-emerald-600"
              />

              <span className="text-[10px] font-semibold text-slate-500">
                Your payment information is protected with secure checkout.
              </span>
            </div>
          </section>

          {/* =================================================
              COUPON
          ================================================= */}

          <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-bold text-slate-950">
                  Have a coupon?
                </h2>

                <p className="mt-1 text-[10px] text-slate-400">
                  Apply an available promotional code.
                </p>
              </div>

              {couponApplied && (
                <span className="st-badge st-badge-success">
                  10% applied
                </span>
              )}
            </div>

            <div className="mt-4 flex gap-2">
              <input
                type="text"
                value={coupon}
                onChange={(event) =>
                  setCoupon(event.target.value)
                }
                placeholder="Enter coupon code"
                className="st-input"
              />

              <button
                type="button"
                onClick={applyCoupon}
                className="shrink-0 rounded-xl bg-slate-950 px-5 text-xs font-bold text-white transition hover:bg-[#635BFF]"
              >
                Apply
              </button>
            </div>

            {!couponApplied && (
              <div className="mt-2 text-[9px] font-medium text-slate-400">
                Demo code:{" "}
                <span className="font-bold text-slate-600">
                  SHOP10
                </span>
              </div>
            )}
          </section>
        </div>

        {/* ===================================================
            RIGHT / ORDER SUMMARY
        =================================================== */}

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_3px_15px_rgba(16,24,40,0.05)] sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold tracking-[-0.025em] text-slate-950">
                Order summary
              </h2>

              <span className="text-[10px] font-bold text-slate-400">
                {cartItems.reduce(
                  (sum, item) =>
                    sum +
                    Number(item.quantity || 0),
                  0
                )}{" "}
                items
              </span>
            </div>

            {/* Products */}

            <div className="mt-5 space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3"
                >
                  <Link
                    to={`/product/${item.id}`}
                    className="st-product-image h-14 w-14 shrink-0 overflow-hidden rounded-xl"
                  >
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="h-full w-full object-contain p-1.5"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="line-clamp-1 text-xs font-bold text-slate-800">
                      {item.productName}
                    </div>

                    <div className="mt-1 text-[10px] font-medium text-slate-400">
                      Qty: {item.quantity}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-950">
                      ₹
                      {(
                        Number(
                          item.productPrice || 0
                        ) * item.quantity
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Divider */}

            <div className="my-5 border-t border-slate-100" />

            {/* Pricing */}

            <div className="space-y-3">
              <SummaryRow
                label="Subtotal"
                value={`₹${subtotal.toLocaleString(
                  "en-IN"
                )}`}
              />

              {discount > 0 && (
                <SummaryRow
                  label="Product discount"
                  value={`-₹${discount.toLocaleString(
                    "en-IN"
                  )}`}
                  positive
                />
              )}

              {couponDiscount > 0 && (
                <SummaryRow
                  label="Coupon discount"
                  value={`-₹${couponDiscount.toLocaleString(
                    "en-IN"
                  )}`}
                  positive
                />
              )}

              <SummaryRow
                label="Delivery"
                value={
                  deliveryCharge === 0
                    ? "FREE"
                    : `₹${deliveryCharge.toLocaleString(
                        "en-IN"
                      )}`
                }
                positive={deliveryCharge === 0}
              />

              <SummaryRow
                label="Estimated tax"
                value={`₹${tax.toLocaleString(
                  "en-IN"
                )}`}
              />
            </div>

            {/* Divider */}

            <div className="my-5 border-t border-slate-100" />

            {/* Total */}

            <div className="flex items-end justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Total payable
                </div>

                <div className="mt-1 font-display text-2xl font-bold tracking-[-0.04em] text-slate-950">
                  ₹
                  {finalTotal.toLocaleString(
                    "en-IN"
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="text-[9px] font-semibold text-slate-400">
                  You save
                </div>

                <div className="text-xs font-bold text-emerald-600">
                  ₹
                  {(
                    discount +
                    couponDiscount
                  ).toLocaleString(
                    "en-IN"
                  )}
                </div>
              </div>
            </div>

            {/* Desktop place order */}

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={placingOrder}
              className="mt-6 hidden min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-[#635BFF] disabled:cursor-not-allowed disabled:opacity-60 sm:flex"
            >
              {placingOrder ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Placing order...
                </>
              ) : (
                <>
                  Place order
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            {/* Secure */}

            <div className="mt-5 flex items-start gap-2.5 border-t border-slate-100 pt-5">
              <ShieldCheck
                size={16}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <div>
                <div className="text-[10px] font-bold text-slate-700">
                  Secure checkout
                </div>

                <p className="mt-1 text-[9px] leading-5 text-slate-400">
                  Your order details are protected and your payment is processed
                  through a secure checkout.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* =====================================================
          MOBILE PLACE ORDER BAR
      ===================================================== */}

      <div className="fixed bottom-[66px] left-0 right-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur-xl sm:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">
              Total
            </div>

            <div className="font-display text-lg font-bold text-slate-950">
              ₹
              {finalTotal.toLocaleString(
                "en-IN"
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={placingOrder}
            className="flex min-h-11 flex-[1.5] items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-bold text-white disabled:opacity-60"
          >
            {placingOrder ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Processing...
              </>
            ) : (
              <>
                Place order
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   CHECKOUT SECTION HEADER
========================================================= */

const CheckoutSectionHeader = ({
  number,
  icon: Icon,
  title,
  description,
}) => {
  return (
    <div className="flex items-start gap-3">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eeedff] text-[#635BFF]">
        <Icon size={17} />

        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-950 px-1 text-[8px] font-bold text-white">
          {number}
        </span>
      </div>

      <div>
        <h2 className="font-display text-base font-bold text-slate-950 sm:text-lg">
          {title}
        </h2>

        <p className="mt-1 text-[10px] leading-5 text-slate-400 sm:text-xs">
          {description}
        </p>
      </div>
    </div>
  );
};

/* =========================================================
   INPUT FIELD
========================================================= */

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  maxLength,
  textarea = false,
}) => {
  const sharedClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#635BFF]/40 focus:bg-white focus:ring-4 focus:ring-[#635BFF]/10";

  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
        {label}
      </span>

      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={3}
          className={`${sharedClass} resize-none py-3.5`}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
          className={`${sharedClass} h-11`}
        />
      )}
    </label>
  );
};

/* =========================================================
   DELIVERY OPTION
========================================================= */

const DeliveryOption = ({
  value,
  selected,
  onChange,
  icon: Icon,
  title,
  description,
  price,
}) => {
  const isSelected = selected === value;

  return (
    <button
      type="button"
      onClick={() => onChange(value)}
      className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition ${
        isSelected
          ? "border-[#635BFF]/25 bg-[#eeedff]/60"
          : "border-slate-200 bg-white hover:bg-slate-50"
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          isSelected
            ? "bg-[#635BFF] text-white"
            : "bg-slate-100 text-slate-500"
        }`}
      >
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="text-xs font-bold text-slate-900">
          {title}
        </div>

        <div className="mt-1 text-[10px] leading-5 text-slate-400">
          {description}
        </div>
      </div>

      <div className="text-right">
        <div
          className={`text-xs font-bold ${
            price === "FREE"
              ? "text-emerald-600"
              : "text-slate-900"
          }`}
        >
          {price}
        </div>
      </div>

      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          isSelected
            ? "border-[#635BFF] bg-[#635BFF] text-white"
            : "border-slate-300 text-transparent"
        }`}
      >
        <Check size={12} strokeWidth={3} />
      </span>
    </button>
  );
};

/* =========================================================
   PAYMENT OPTION
========================================================= */

const PaymentOption = ({
  value,
  selected,
  onChange,
  icon: Icon,
  title,
  description,
  disabled = false,
  badge,
}) => {
  const isSelected = selected === value;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onChange(value)}
      className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition ${
        disabled
          ? "cursor-not-allowed border-slate-100 bg-slate-50 opacity-60"
          : isSelected
            ? "border-[#635BFF]/25 bg-[#eeedff]/60"
            : "border-slate-200 bg-white hover:bg-slate-50"
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          isSelected
            ? "bg-[#635BFF] text-white"
            : "bg-slate-100 text-slate-500"
        }`}
      >
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-900">
            {title}
          </span>

          {badge && (
            <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-500">
              {badge}
            </span>
          )}
        </div>

        <div className="mt-1 text-[10px] leading-5 text-slate-400">
          {description}
        </div>
      </div>

      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          isSelected
            ? "border-[#635BFF] bg-[#635BFF] text-white"
            : "border-slate-300 text-transparent"
        }`}
      >
        <Check size={12} strokeWidth={3} />
      </span>
    </button>
  );
};

/* =========================================================
   SUMMARY ROW
========================================================= */

const SummaryRow = ({
  label,
  value,
  positive = false,
}) => {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-500">
        {label}
      </span>

      <span
        className={
          positive
            ? "font-semibold text-emerald-600"
            : "font-semibold text-slate-900"
        }
      >
        {value}
      </span>
    </div>
  );
};

export default Checkout;