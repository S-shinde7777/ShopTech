import { BrowserRouter, Route, Routes } from "react-router-dom";

// Layout
import Navbar from "./component/layout/Navbar";
import MobileNav from "./component/layout/MobileNav";
import Footer from "./component/layout/Footer";

// Context
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

// Pages
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Categories from "./pages/Categories";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Offers from "./pages/Offers";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";

/* =========================================================
   404 PAGE
========================================================= */

const NotFound = () => {
  return (
    <div className="st-container flex min-h-[65vh] items-center justify-center py-20">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[26px] bg-[#eeedff] text-3xl">
          🛍️
        </div>

        <div className="mt-6 font-display text-6xl font-bold tracking-[-0.06em] text-slate-950">
          404
        </div>

        <h1 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-slate-950">
          This page doesn't exist.
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          The page you're looking for may have moved or the URL may be
          incorrect.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <a
            href="/"
            className="st-btn-primary"
          >
            Go home
          </a>

          <a
            href="/shop"
            className="st-btn-secondary"
          >
            Browse shop
          </a>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   APP LAYOUT
========================================================= */

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <Navbar />

      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="min-h-[60vh] pb-20 lg:pb-0">
        <Routes>
          {/* Home */}

          <Route
            path="/"
            element={<Home />}
          />

          {/* Shop */}

          <Route
            path="/shop"
            element={<Shop />}
          />

          {/* Product */}

          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          {/* Categories */}

          <Route
            path="/categories"
            element={<Categories />}
          />

          {/* Cart */}

          <Route
            path="/cart"
            element={<Cart />}
          />

          {/* Wishlist */}

          <Route
            path="/wishlist"
            element={<Wishlist />}
          />

          {/* Offers */}

          <Route
            path="/offers"
            element={<Offers />}
          />

          {/* Checkout */}

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          {/* Orders */}

          <Route
            path="/orders"
            element={<Orders />}
          />

          {/* Profile */}

          <Route
            path="/profile"
            element={<Profile />}
          />

          {/* Contact */}

          <Route
            path="/contact"
            element={<Contact />}
          />

          {/* Authentication */}

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* 404 */}

          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </main>

      {/* =====================================================
          MOBILE BOTTOM NAV
      ===================================================== */}

      <MobileNav />

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <Footer />
    </div>
  );
};

/* =========================================================
   ROOT APP
========================================================= */

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <AppLayout />
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;