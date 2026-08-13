import { useEffect, useState } from "react";
import { ArrowRight, Flame } from "lucide-react";
import { Link } from "react-router-dom";
import { fetchProducts, normalizeProduct } from "../../utils/backendAdapter";
import ProductCard from "../product/ProductCard";
import SectionHeader from "../common/SectionHeader";

const TrendingProducts = ({
  onAddToCart,
  onToggleWishlist,
  wishlistIds = [],
}) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data.map((product, index) => normalizeProduct(product, index)));
      } catch (error) {
        console.error("Failed to load trending products:", error);
        setProducts([]);
      }
    };

    loadProducts();
  }, []);

  const trendingProducts = products
    .filter((product) => product.isTrending)
    .slice(0, 8);

  return (
    <section className="st-container st-section">
      <SectionHeader
        eyebrow="What's hot"
        title="Trending right now"
        description="Popular picks getting attention from shoppers across ShopTech."
        actionText="Explore all"
        actionLink="/shop"
      />

      {/* =====================================================
          TRENDING INTRO STRIP
      ===================================================== */}

      <div className="mb-6 flex items-center justify-between rounded-2xl border border-orange-100 bg-orange-50/70 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
            <Flame
              size={17}
              fill="currentColor"
            />
          </div>

          <div>
            <div className="text-xs font-bold text-slate-900 sm:text-sm">
              Moving fast
            </div>

            <div className="text-[10px] font-medium text-slate-500 sm:text-xs">
              These products are getting noticed.
            </div>
          </div>
        </div>

        <Link
          to="/offers"
          className="hidden items-center gap-1.5 text-xs font-bold text-orange-600 sm:flex"
        >
          See offers
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* =====================================================
          MOBILE / TABLET HORIZONTAL RAIL
      ===================================================== */}

      <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide md:hidden">
        {trendingProducts.map((product) => (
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

        {/* View all card */}

        <Link
          to="/shop"
          className="flex min-h-full w-[150px] shrink-0 flex-col items-center justify-center rounded-[22px] border border-dashed border-slate-300 bg-slate-50 p-5 text-center"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#635BFF] shadow-sm">
            <ArrowRight size={18} />
          </div>

          <div className="mt-4 font-display text-sm font-bold text-slate-900">
            See all products
          </div>

          <div className="mt-1 text-[10px] font-medium leading-4 text-slate-400">
            Explore the full ShopTech collection
          </div>
        </Link>
      </div>

      {/* =====================================================
          DESKTOP GRID
      ===================================================== */}

      <div className="hidden grid-cols-4 gap-5 md:grid">
        {trendingProducts.slice(0, 8).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            isWishlisted={wishlistIds.includes(product.id)}
          />
        ))}
      </div>

      {/* =====================================================
          MOBILE CTA
      ===================================================== */}

      <div className="mt-5 flex justify-center md:hidden">
        <Link
          to="/shop"
          className="group inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-xs font-bold text-slate-700 shadow-sm transition active:scale-[0.98]"
        >
          Explore all products

          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
};

export default TrendingProducts;