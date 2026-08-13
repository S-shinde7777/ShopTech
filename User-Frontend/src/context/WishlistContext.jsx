import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const WishlistContext = createContext(null);

const WISHLIST_STORAGE_KEY = "shoptech_wishlist";

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const savedWishlist =
        localStorage.getItem(WISHLIST_STORAGE_KEY);

      return savedWishlist
        ? JSON.parse(savedWishlist)
        : [];
    } catch (error) {
      console.error("Failed to load wishlist:", error);
      return [];
    }
  });

  /* =========================================================
     SAVE WISHLIST
  ========================================================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistItems)
      );
    } catch (error) {
      console.error(
        "Failed to save wishlist:",
        error
      );
    }
  }, [wishlistItems]);

  /* =========================================================
     ADD TO WISHLIST
  ========================================================= */

  const addToWishlist = (product) => {
    if (!product?.id) return;

    setWishlistItems((currentItems) => {
      const alreadyExists = currentItems.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        return currentItems;
      }

      return [...currentItems, product];
    });
  };

  /* =========================================================
     REMOVE FROM WISHLIST
  ========================================================= */

  const removeFromWishlist = (productId) => {
    setWishlistItems((currentItems) =>
      currentItems.filter(
        (item) => item.id !== productId
      )
    );
  };

  /* =========================================================
     TOGGLE WISHLIST
  ========================================================= */

  const toggleWishlist = (product) => {
    if (!product?.id) return;

    setWishlistItems((currentItems) => {
      const exists = currentItems.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return currentItems.filter(
          (item) => item.id !== product.id
        );
      }

      return [...currentItems, product];
    });
  };

  /* =========================================================
     CLEAR WISHLIST
  ========================================================= */

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  /* =========================================================
     CHECK PRODUCT
  ========================================================= */

  const isWishlisted = (productId) => {
    return wishlistItems.some(
      (item) => item.id === productId
    );
  };

  /* =========================================================
     WISHLIST IDs
  ========================================================= */

  const wishlistIds = useMemo(() => {
    return wishlistItems.map((item) => item.id);
  }, [wishlistItems]);

  /* =========================================================
     TOTAL ITEMS
  ========================================================= */

  const totalWishlistItems = wishlistItems.length;

  /* =========================================================
     CONTEXT VALUE
  ========================================================= */

  const value = {
    wishlistItems,
    wishlistIds,
    totalWishlistItems,

    addToWishlist,
    removeFromWishlist,
    toggleWishlist,

    clearWishlist,
    isWishlisted,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

/* =========================================================
   CUSTOM HOOK
========================================================= */

export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
};

export default WishlistContext;