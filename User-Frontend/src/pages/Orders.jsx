import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  MapPin,
  Package,
  PackageCheck,
  RotateCcw,
  Search,
  Truck,
  XCircle,
} from "lucide-react";

import EmptyState from "../component/common/EmptyState";

const mockOrders = [
  {
    id: "ST-28473165",
    date: "12 Aug 2026",
    status: "Delivered",
    statusMessage: "Delivered successfully",
    total: 29999,
    paymentMode: "Cash on delivery",
    items: [
      {
        id: "p001",
        productName: "Sony WH-1000XM5",
        productImage:
          "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
        price: 29999,
        quantity: 1,
      },
    ],
    address: {
      fullName: "Sagar Shinde",
      phone: "98XXXXXX21",
      address: "Pune, Maharashtra",
      pincode: "411001",
    },
  },

  {
    id: "ST-17392451",
    date: "08 Aug 2026",
    status: "Shipped",
    statusMessage: "On the way to you",
    total: 15498,
    paymentMode: "Cash on delivery",
    items: [
      {
        id: "p010",
        productName: "JBL Charge 5",
        productImage:
          "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80",
        price: 13999,
        quantity: 1,
      },
      {
        id: "p009",
        productName: "Nike Everyday Crew Socks",
        productImage:
          "https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&w=600&q=80",
        price: 749,
        quantity: 2,
      },
    ],
    address: {
      fullName: "Sagar Shinde",
      phone: "98XXXXXX21",
      address: "Pune, Maharashtra",
      pincode: "411001",
    },
  },

  {
    id: "ST-62918473",
    date: "02 Aug 2026",
    status: "Confirmed",
    statusMessage: "Order confirmed",
    total: 11999,
    paymentMode: "Cash on delivery",
    items: [
      {
        id: "p005",
        productName: "Nike Air Max 270",
        productImage:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        price: 11999,
        quantity: 1,
      },
    ],
    address: {
      fullName: "Sagar Shinde",
      phone: "98XXXXXX21",
      address: "Pune, Maharashtra",
      pincode: "411001",
    },
  },

  {
    id: "ST-48172639",
    date: "28 Jul 2026",
    status: "Cancelled",
    statusMessage: "Order cancelled",
    total: 3499,
    paymentMode: "Cash on delivery",
    items: [
      {
        id: "p015",
        productName: "Premium Urban Backpack",
        productImage:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
        price: 3499,
        quantity: 1,
      },
    ],
    address: {
      fullName: "Sagar Shinde",
      phone: "98XXXXXX21",
      address: "Pune, Maharashtra",
      pincode: "411001",
    },
  },
];

const Orders = () => {
  const [searchParams] = useSearchParams();

  const successOrderId =
    searchParams.get("success");

  const [activeFilter, setActiveFilter] =
    useState("All");

  const [search, setSearch] = useState("");

  const [expandedOrder, setExpandedOrder] =
    useState(successOrderId || null);

  const filteredOrders = useMemo(() => {
    let result = [...mockOrders];

    if (activeFilter !== "All") {
      result = result.filter(
        (order) =>
          order.status === activeFilter
      );
    }

    const normalizedSearch =
      search.trim().toLowerCase();

    if (normalizedSearch) {
      result = result.filter((order) => {
        const searchableText = [
          order.id,
          order.status,
          ...order.items.map(
            (item) => item.productName
          ),
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(
          normalizedSearch
        );
      });
    }

    return result;
  }, [activeFilter, search]);

  return (
    <div className="st-container pb-20 pt-5 sm:pt-8">
      {/* =====================================================
          SUCCESS MESSAGE
      ===================================================== */}

      {successOrderId && (
        <div className="mb-5 overflow-hidden rounded-[22px] border border-emerald-100 bg-emerald-50 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <Check
                size={19}
                strokeWidth={2.5}
              />
            </div>

            <div>
              <div className="text-sm font-bold text-emerald-800">
                Order placed successfully
              </div>

              <p className="mt-1 text-xs leading-5 text-emerald-700">
                Your order{" "}
                <span className="font-bold">
                  #{successOrderId}
                </span>{" "}
                has been received. You can track it from this page.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mb-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eeedff] text-[#635BFF]">
            <Package size={18} />
          </div>

          <div>
            <h1 className="font-display text-2xl font-bold tracking-[-0.04em] text-slate-950 sm:text-3xl">
              My orders
            </h1>

            <p className="mt-0.5 text-xs font-medium text-slate-400">
              Track your orders and review your purchase history.
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          SUMMARY CARDS
      ===================================================== */}

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <OrderStat
          label="Total orders"
          value={mockOrders.length}
          icon={Package}
        />

        <OrderStat
          label="Delivered"
          value={
            mockOrders.filter(
              (order) =>
                order.status ===
                "Delivered"
            ).length
          }
          icon={PackageCheck}
        />

        <OrderStat
          label="In progress"
          value={
            mockOrders.filter(
              (order) =>
                ["Confirmed", "Shipped"].includes(
                  order.status
                )
            ).length
          }
          icon={Truck}
        />

        <OrderStat
          label="Cancelled"
          value={
            mockOrders.filter(
              (order) =>
                order.status ===
                "Cancelled"
            ).length
          }
          icon={XCircle}
        />
      </div>

      {/* =====================================================
          SEARCH + FILTERS
      ===================================================== */}

      <div className="mb-6 rounded-[22px] border border-slate-200 bg-white p-3 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-4">
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search by order ID or product..."
            className="st-input min-h-11 pl-10"
          />
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {[
            "All",
            "Confirmed",
            "Shipped",
            "Delivered",
            "Cancelled",
          ].map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() =>
                setActiveFilter(filter)
              }
              className={`min-h-9 shrink-0 rounded-xl px-3 text-[10px] font-bold transition ${
                activeFilter === filter
                  ? "bg-slate-950 text-white"
                  : "border border-slate-200 bg-white text-slate-500"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* =====================================================
          EMPTY
      ===================================================== */}

      {filteredOrders.length === 0 ? (
        <div className="rounded-[26px] border border-slate-200 bg-white">
          <EmptyState
            type="orders"
            title="No matching orders"
            description="Try another order ID or clear the current filter."
            actionText="Continue shopping"
            actionLink="/shop"
          />
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              expanded={
                expandedOrder === order.id
              }
              onToggle={() =>
                setExpandedOrder(
                  expandedOrder ===
                    order.id
                    ? null
                    : order.id
                )
              }
            />
          ))}
        </div>
      )}

      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <div className="mt-8 overflow-hidden rounded-[24px] bg-slate-950 p-5 text-white sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-display text-lg font-bold tracking-[-0.03em] sm:text-xl">
              Looking for something new?
            </div>

            <p className="mt-1 text-xs leading-5 text-slate-400">
              Discover more products and make your next ShopTech order.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-xl bg-white px-5 text-xs font-bold text-slate-950 transition hover:bg-slate-100"
          >
            Continue shopping
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   ORDER CARD
========================================================= */

const OrderCard = ({
  order,
  expanded,
  onToggle,
}) => {
  const firstItem = order.items[0];

  const extraItems =
    order.items.length - 1;

  return (
    <article className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_2px_12px_rgba(16,24,40,0.04)]">
      {/* ===================================================
          MAIN ROW
      =================================================== */}

      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Product */}

          <div className="flex min-w-0 gap-3">
            <Link
              to={`/product/${firstItem.id}`}
              className="st-product-image h-[82px] w-[82px] shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-24"
            >
              <img
                src={firstItem.productImage}
                alt={firstItem.productName}
                className="h-full w-full object-contain p-2.5"
              />
            </Link>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <OrderStatus
                  status={order.status}
                />

                <span className="text-[10px] font-medium text-slate-400">
                  {order.date}
                </span>
              </div>

              <Link
                to={`/product/${firstItem.id}`}
                className="mt-2 line-clamp-2 block max-w-md font-display text-sm font-bold leading-5 tracking-[-0.02em] text-slate-900 transition hover:text-[#635BFF] sm:text-base"
              >
                {firstItem.productName}
              </Link>

              {extraItems > 0 && (
                <div className="mt-1 text-[10px] font-semibold text-slate-400">
                  + {extraItems} more{" "}
                  {extraItems === 1
                    ? "item"
                    : "items"}
                </div>
              )}

              <div className="mt-2 text-[10px] font-semibold text-slate-400">
                Order #{order.id}
              </div>
            </div>
          </div>

          {/* Right */}

          <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:min-w-[230px] sm:border-0 sm:pt-0">
            <div>
              <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">
                Total
              </div>

              <div className="mt-0.5 font-display text-lg font-bold text-slate-950">
                ₹
                {order.total.toLocaleString(
                  "en-IN"
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onToggle}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 transition ${
                expanded
                  ? "bg-slate-950 text-white"
                  : "bg-white text-slate-500 hover:bg-slate-50"
              }`}
              aria-label={
                expanded
                  ? "Collapse order"
                  : "View order details"
              }
            >
              <ChevronDown
                size={17}
                className={`transition-transform ${
                  expanded
                    ? "rotate-180"
                    : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================
          EXPANDED DETAILS
      =================================================== */}

      {expanded && (
        <div className="border-t border-slate-100 bg-slate-50/50 p-4 sm:p-5">
          {/* Tracking */}

          <OrderTimeline status={order.status} />

          {/* Items */}

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
              Order items
            </div>

            <div className="mt-4 space-y-3">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3"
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
                    <Link
                      to={`/product/${item.id}`}
                      className="line-clamp-1 text-xs font-bold text-slate-800 hover:text-[#635BFF]"
                    >
                      {item.productName}
                    </Link>

                    <div className="mt-1 text-[10px] text-slate-400">
                      Qty: {item.quantity}
                    </div>
                  </div>

                  <div className="text-xs font-bold text-slate-950">
                    ₹
                    {(
                      item.price *
                      item.quantity
                    ).toLocaleString(
                      "en-IN"
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery information */}

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <MapPin
                  size={15}
                  className="text-[#635BFF]"
                />
                Delivery address
              </div>

              <div className="mt-3 text-xs leading-5 text-slate-500">
                <div className="font-semibold text-slate-700">
                  {order.address.fullName}
                </div>

                <div>
                  {order.address.address}
                </div>

                <div>
                  PIN:{" "}
                  {order.address.pincode}
                </div>

                <div>
                  {order.address.phone}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <Clock3
                  size={15}
                  className="text-[#635BFF]"
                />
                Payment
              </div>

              <div className="mt-3">
                <div className="text-xs font-semibold text-slate-700">
                  {order.paymentMode}
                </div>

                <div className="mt-1 text-[10px] leading-5 text-slate-400">
                  Total paid / payable: ₹
                  {order.total.toLocaleString(
                    "en-IN"
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}

          <div className="mt-4 flex flex-wrap gap-2">
            {order.status ===
              "Delivered" && (
              <button
                type="button"
                className="flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700"
              >
                <RotateCcw size={14} />
                Buy again
              </button>
            )}

            {order.status !==
              "Cancelled" && (
              <button
                type="button"
                className="flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700"
              >
                Need help?
              </button>
            )}

            <Link
              to="/shop"
              className="flex min-h-10 items-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-bold text-white"
            >
              Shop more
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </article>
  );
};

/* =========================================================
   STATUS
========================================================= */

const OrderStatus = ({
  status,
}) => {
  const config = {
    Confirmed: {
      label: "Confirmed",
      classes:
        "bg-blue-50 text-blue-700",
    },

    Shipped: {
      label: "Shipped",
      classes:
        "bg-violet-50 text-violet-700",
    },

    Delivered: {
      label: "Delivered",
      classes:
        "bg-emerald-50 text-emerald-700",
    },

    Cancelled: {
      label: "Cancelled",
      classes:
        "bg-rose-50 text-rose-700",
    },
  };

  const current =
    config[status] || {
      label: status,
      classes:
        "bg-slate-100 text-slate-600",
    };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${current.classes}`}
    >
      {current.label}
    </span>
  );
};

/* =========================================================
   ORDER TIMELINE
========================================================= */

const OrderTimeline = ({
  status,
}) => {
  const steps = [
    {
      key: "Confirmed",
      label: "Order confirmed",
      icon: Check,
    },
    {
      key: "Shipped",
      label: "Shipped",
      icon: Truck,
    },
    {
      key: "Delivered",
      label: "Delivered",
      icon: PackageCheck,
    },
  ];

  const currentIndex =
    status === "Cancelled"
      ? -1
      : Math.max(
          steps.findIndex(
            (step) =>
              step.key === status
          ),
          0
        );

  if (status === "Cancelled") {
    return (
      <div className="rounded-2xl border border-rose-100 bg-rose-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
            <XCircle size={17} />
          </div>

          <div>
            <div className="text-xs font-bold text-rose-800">
              This order was cancelled
            </div>

            <div className="mt-1 text-[10px] leading-5 text-rose-600">
              Contact support if you need help with this order.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
        Order tracking
      </div>

      <div className="mt-5 grid grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const completed =
            index <= currentIndex;

          const active =
            index === currentIndex;

          return (
            <div
              key={step.key}
              className="relative text-center"
            >
              {/* Connector */}

              {index < steps.length - 1 && (
                <span
                  className={`absolute left-[50%] top-4 h-0.5 w-full ${
                    index < currentIndex
                      ? "bg-[#635BFF]"
                      : "bg-slate-200"
                  }`}
                />
              )}

              {/* Icon */}

              <div
                className={`relative z-10 mx-auto flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                  completed
                    ? "border-[#635BFF] bg-[#635BFF] text-white"
                    : "border-slate-200 bg-white text-slate-300"
                } ${
                  active
                    ? "ring-4 ring-[#635BFF]/10"
                    : ""
                }`}
              >
                <Icon size={13} />
              </div>

              {/* Label */}

              <div
                className={`mt-2 text-[9px] font-bold ${
                  completed
                    ? "text-slate-700"
                    : "text-slate-400"
                }`}
              >
                {step.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================
   ORDER STAT
========================================================= */

const OrderStat = ({
  label,
  value,
  icon: Icon,
}) => {
  return (
    <div className="rounded-[20px] border border-slate-200 bg-white p-4 shadow-[0_2px_12px_rgba(16,24,40,0.04)]">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eeedff] text-[#635BFF]">
        <Icon size={16} />
      </div>

      <div className="mt-4 font-display text-xl font-bold tracking-[-0.04em] text-slate-950">
        {value}
      </div>

      <div className="mt-0.5 text-[9px] font-bold text-slate-400 sm:text-[10px]">
        {label}
      </div>
    </div>
  );
};

export default Orders;