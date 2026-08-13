import ProductCard from "./ProductCard";
import EmptyState from "../common/EmptyState";
import Loader from "../common/Loader";

const ProductGrid = ({
  products = [],
  loading = false,
  onAddToCart,
  onToggleWishlist,
  wishlistIds = [],
  emptyTitle = "No products found",
  emptyDescription = "We couldn't find any products to display right now.",
  emptyActionText,
  emptyActionLink,
}) => {
  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <Loader
          size="lg"
          text="Loading products..."
        />
      </div>
    );
  }

  if (!products.length) {
    return (
      <EmptyState
        type="search"
        title={emptyTitle}
        description={emptyDescription}
        actionText={emptyActionText}
        actionLink={emptyActionLink}
      />
    );
  }

  return (
    <div
      className="
        grid
        grid-cols-2
        gap-3
        sm:grid-cols-2
        sm:gap-4
        md:grid-cols-3
        md:gap-5
        lg:grid-cols-4
        lg:gap-5
        xl:grid-cols-5
        xl:gap-6
      "
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
          isWishlisted={wishlistIds.includes(product.id)}
        />
      ))}
    </div>
  );
};

export default ProductGrid;