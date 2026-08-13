import { useEffect, useMemo, useState } from "react";
import { Clock3, ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { fetchProducts, normalizeProduct } from "../../utils/backendAdapter";
import ProductCard from "../product/ProductCard";

const FlashSale = ({
  onAddToCart,
  onToggleWishlist,
  wishlistIds = [],
}) => {
  /*
    Temporary flash-sale end time.

    Later this should come from backend:
    banner / campaign / offer API.
  */

  const initialSeconds = 8 * 60 * 60 + 42 * 60 + 31;

  const [remainingSeconds, setRemainingSeconds] =
    useState(initialSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingSeconds((current) => {
        if (current <= 0) {
          clearInterval(timer);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const time = useMemo(() => {
    const hours = Math.floor(remainingSeconds / 3600);

    const minutes = Math.floor(
      (remainingSeconds % 3600) / 60
    );

    const seconds = remainingSeconds % 60;

    return {
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    };
  }, [remainingSeconds]);

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data.map((product, index) => normalizeProduct(product, index)));
      } catch (error) {
        console.error("Failed to load products:", error);
        setProducts([]);
      }
    };

    loadProducts();
  }, []);

  const saleProducts = products
    .filter(
      (product) =>
        Number(product.discount || 0) >= 15 &&
        Number(product.stock || 0) > 0
    )
    .slice(0, 6);

  return (
    <section className="st-container pb-12 md:pb-16">
      <div className="overflow-hidden rounded-[28px] bg-slate-950 shadow-2xl shadow-slate-900/10">
        {/* ===================================================
            TOP SALE HEADER
        =================================================== */}

        <div className="relative overflow-hidden px-5 py-7 sm:px-7 lg:px-10 lg:py-8">
          {/* Decorative glow */}

          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            {/* Sale information */}

            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/75">
                <Zap
                  size={12}
                  className="fill-yellow-400 text-yellow-400"
                />

                Flash Sale
              </div>

              <h2 className="font-display text-2xl font-bold tracking-[-0.04em] text-white sm:text-3xl md:text-4xl">
                Deals that won't wait.
              </h2>

              <p className="mt-2 max-w-xl text-xs leading-6 text-slate-400 sm:text-sm">
                Limited-time prices on products people are loving right
                now. Grab yours before the timer runs out.
              </p>
            </div>

            {/* Countdown */}

            <div className="shrink-0">
              <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                <Clock3 size={12} />
                Ends in
              </div>

              <div className="flex items-center gap-1.5">
                <div className="min-w-[48px] rounded-xl border border-white/10 bg-white/10 px-2 py-2.5 text-center backdrop-blur sm:min-w-[58px]">
                  <div className="font-display text-lg font-bold text-white sm:text-xl">
                    {time.hours}
                  </div>

                  <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">
                    Hrs
                  </div>
                </div>

                <span className="pb-4 text-slate-500">
                  :
                </span>

                <div className="min-w-[48px] rounded-xl border border-white/10 bg-white/10 px-2 py-2.5 text-center backdrop-blur sm:min-w-[58px]">
                  <div className="font-display text-lg font-bold text-white sm:text-xl">
                    {time.minutes}
                  </div>

                  <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">
                    Min
                  </div>
                </div>

                <span className="pb-4 text-slate-500">
                  :
                </span>

                <div className="min-w-[48px] rounded-xl border border-white/10 bg-white/10 px-2 py-2.5 text-center backdrop-blur sm:min-w-[58px]">
                  <div className="font-display text-lg font-bold text-white sm:text-xl">
                    {time.seconds}
                  </div>

                  <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">
                    Sec
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================
            PRODUCT AREA
        =================================================== */}

        <div className="border-t border-white/10 bg-slate-900/60 px-5 py-5 sm:px-7 lg:px-10">
          {/* Mobile/tablet horizontal scroll */}

          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide md:hidden">
            {saleProducts.map((product) => (
              <div
                key={product.id}
                className="w-[210px] shrink-0"
              >
                <ProductCard
                  product={product}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={wishlistIds.includes(product.id)}
                />
              </div>
            ))}
          </div>

          {/* Desktop */}

          <div className="hidden grid-cols-3 gap-4 md:grid xl:grid-cols-4">
            {saleProducts.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlistIds.includes(product.id)}
              />
            ))}
          </div>

          {/* Footer link */}

          <div className="mt-5 flex justify-center">
            <Link
              to="/offers"
              className="group inline-flex items-center gap-2 text-xs font-bold text-white/70 transition hover:text-white sm:text-sm"
            >
              View all flash deals

              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlashSale;