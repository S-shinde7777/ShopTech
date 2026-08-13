import { useEffect, useMemo, useState } from "react";
import { fetchProducts, normalizeProduct } from "../../utils/backendAdapter";
import ProductGrid from "../product/ProductGrid";
import SectionHeader from "../common/SectionHeader";

const FeaturedProducts = ({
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
        console.error("Failed to load products:", error);
        setProducts([]);
      }
    };

    loadProducts();
  }, []);

  const featuredProducts = useMemo(() => {
    return products
      .filter((product) => product.isFeatured)
      .slice(0, 10);
  }, [products]);

  return (
    <section className="st-container st-section">
      <SectionHeader
        eyebrow="Handpicked for you"
        title="Featured products"
        description="A carefully selected mix of products worth putting on your radar."
        actionText="Shop all products"
        actionLink="/shop"
      />

      <ProductGrid
        products={featuredProducts}
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
        wishlistIds={wishlistIds}
        emptyTitle="No featured products"
        emptyDescription="Featured products will appear here once they're available."
        emptyActionText="Explore shop"
        emptyActionLink="/shop"
      />
    </section>
  );
};

export default FeaturedProducts;