import Hero from "../component/home/Hero";
import CategoryStrip from "../component/home/CategoryStrip";
import FlashSale from "../component/home/FlashSale";
import FeaturedProducts from "../component/home/FeaturedProducts";
import PromoBanner from "../component/home/PromoBanner";
import TrendingProducts from "../component/home/TrendingProducts";
import WhyShopTech from "../component/home/WhyShopTech";
import Reviews from "../component/home/Reviews";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const Home = () => {
  const { addToCart } = useCart();

  const {
    wishlistIds,
    toggleWishlist,
  } = useWishlist();

  return (
    <div className="overflow-hidden">
      {/* =====================================================
          HERO
      ===================================================== */}

      <Hero />

      {/* =====================================================
          CATEGORIES
      ===================================================== */}

      <CategoryStrip />

      {/* =====================================================
          FLASH SALE
      ===================================================== */}

      <FlashSale
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        wishlistIds={wishlistIds}
      />

      {/* =====================================================
          FEATURED PRODUCTS
      ===================================================== */}

      <FeaturedProducts
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        wishlistIds={wishlistIds}
      />

      {/* =====================================================
          PROMOTIONAL BANNER
      ===================================================== */}

      <PromoBanner bannerIndex={0} />

      {/* =====================================================
          TRENDING PRODUCTS
      ===================================================== */}

      <TrendingProducts
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        wishlistIds={wishlistIds}
      />

      {/* =====================================================
          SECOND PROMO
      ===================================================== */}

      <PromoBanner bannerIndex={1} />

      {/* =====================================================
          WHY SHOPTECH
      ===================================================== */}

      <WhyShopTech />

      {/* =====================================================
          REVIEWS
      ===================================================== */}

      <Reviews />
    </div>
  );
};

export default Home;