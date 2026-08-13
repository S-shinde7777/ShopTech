import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "shoptech_cart";

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);

      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Failed to load cart:", error);
      return [];
    }
  });

  /* =========================================================
     SAVE CART TO LOCAL STORAGE
  ========================================================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cartItems)
      );
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  }, [cartItems]);

  /* =========================================================
     ADD TO CART
  ========================================================= */

  const addToCart = (product, quantity = 1) => {
    if (!product?.id) return;

    const requestedQuantity = Math.max(
      1,
      Number(quantity) || 1
    );

    const productStock = Math.max(
      0,
      Number(product.stock ?? 999)
    );

    if (productStock === 0) return;

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        const nextQuantity = Math.min(
          existingItem.quantity + requestedQuantity,
          productStock
        );

        return currentItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: nextQuantity,
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity: Math.min(
            requestedQuantity,
            productStock
          ),
        },
      ];
    });
  };

  /* =========================================================
     REMOVE FROM CART
  ========================================================= */

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  /* =========================================================
     UPDATE QUANTITY
  ========================================================= */

  const updateQuantity = (productId, quantity) => {
    const requestedQuantity = Number(quantity);

    setCartItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        const maxStock = Math.max(
          1,
          Number(item.stock ?? 999)
        );

        const nextQuantity = Math.min(
          Math.max(1, requestedQuantity || 1),
          maxStock
        );

        return {
          ...item,
          quantity: nextQuantity,
        };
      })
    );
  };

  /* =========================================================
     INCREASE QUANTITY
  ========================================================= */

  const increaseQuantity = (productId) => {
    setCartItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        const maxStock = Math.max(
          1,
          Number(item.stock ?? 999)
        );

        return {
          ...item,
          quantity: Math.min(
            item.quantity + 1,
            maxStock
          ),
        };
      })
    );
  };

  /* =========================================================
     DECREASE QUANTITY
  ========================================================= */

  const decreaseQuantity = (productId) => {
    setCartItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        return {
          ...item,
          quantity: Math.max(
            1,
            item.quantity - 1
          ),
        };
      })
    );
  };

  /* =========================================================
     CLEAR CART
  ========================================================= */

  const clearCart = () => {
    setCartItems([]);
  };

  /* =========================================================
     CHECK IF PRODUCT EXISTS
  ========================================================= */

  const isInCart = (productId) => {
    return cartItems.some(
      (item) => item.id === productId
    );
  };

  /* =========================================================
     GET PRODUCT QUANTITY
  ========================================================= */

  const getCartQuantity = (productId) => {
    const item = cartItems.find(
      (cartItem) => cartItem.id === productId
    );

    return item?.quantity || 0;
  };

  /* =========================================================
     TOTAL ITEMS
  ========================================================= */

  const totalItems = useMemo(() => {
    return cartItems.reduce(
      (total, item) =>
        total + Number(item.quantity || 0),
      0
    );
  }, [cartItems]);

  /* =========================================================
     SUBTOTAL
  ========================================================= */

  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) =>
        total +
        Number(item.productPrice || 0) *
          Number(item.quantity || 0),
      0
    );
  }, [cartItems]);

  /* =========================================================
     DISCOUNT
  ========================================================= */

  const discount = useMemo(() => {
    return cartItems.reduce(
      (total, item) => {
        const currentPrice =
          Number(item.productPrice || 0);

        const oldProductPrice =
          Number(item.oldPrice || currentPrice);

        const quantity =
          Number(item.quantity || 0);

        const itemDiscount = Math.max(
          0,
          oldProductPrice - currentPrice
        );

        return total + itemDiscount * quantity;
      },
      0
    );
  }, [cartItems]);

  /* =========================================================
     DELIVERY
  ========================================================= */

  const deliveryFee = useMemo(() => {
    if (subtotal === 0) return 0;

    // Temporary UI/business rule.
    // Later this should come from backend/order logic.
    return subtotal >= 999 ? 0 : 79;
  }, [subtotal]);

  /* =========================================================
     TAX
  ========================================================= */

  const tax = useMemo(() => {
    // Temporary UI calculation.
    // Backend must recalculate this before creating the order.
    return Math.round(subtotal * 0.05);
  }, [subtotal]);

  /* =========================================================
     TOTAL
  ========================================================= */

  const total = useMemo(() => {
    return subtotal + deliveryFee + tax;
  }, [subtotal, deliveryFee, tax]);

  /* =========================================================
     CONTEXT VALUE
  ========================================================= */

  const value = {
    cartItems,

    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,

    clearCart,

    isInCart,
    getCartQuantity,

    totalItems,
    subtotal,
    discount,
    deliveryFee,
    tax,
    total,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

/* =========================================================
   CUSTOM HOOK
========================================================= */

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
};

export default CartContext;