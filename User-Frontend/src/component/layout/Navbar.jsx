import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Heart,
  UserRound,
  Menu,
  X,
  ChevronDown,
  Package,
  LogOut,
  User,
  Settings,
  ArrowRight,
} from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const Navbar = () => {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const profileRef = useRef(null);

  /* =========================================================
     REAL CONTEXT DATA
  ========================================================= */

  const { totalItems } = useCart();

  const { totalWishlistItems } = useWishlist();

  /*
    Temporary auth state.
    Later this will come from AuthContext.
  */
  const isLoggedIn = false;

  const cartCount = totalItems;
  const wishlistCount = totalWishlistItems;

  /* =========================================================
     OUTSIDE CLICK
  ========================================================= */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  /* =========================================================
     BODY SCROLL
  ========================================================= */

  useEffect(() => {
    document.body.style.overflow = menuOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* =========================================================
     SEARCH
  ========================================================= */

  const handleSearch = (event) => {
    event.preventDefault();

    const trimmedSearch = search.trim();

    if (!trimmedSearch) return;

    navigate(
      `/shop?search=${encodeURIComponent(
        trimmedSearch
      )}`
    );

    setSearch("");
    setSearchOpen(false);
    setMenuOpen(false);
  };

  /* =========================================================
     NAV CLOSE
  ========================================================= */

  const handleNavClick = () => {
    setMenuOpen(false);
    setProfileOpen(false);
    setSearchOpen(false);
  };

  const navLinks = [
    {
      label: "Home",
      path: "/",
    },
    {
      label: "Shop",
      path: "/shop",
    },
    {
      label: "Categories",
      path: "/categories",
    },
    {
      label: "Offers",
      path: "/offers",
      highlight: true,
    },
  ];

  return (
    <>
      {/* =====================================================
          MAIN NAVBAR
      ===================================================== */}

      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="st-container">
          <div className="flex min-h-[68px] items-center justify-between gap-3 lg:min-h-[76px]">
            {/* =================================================
                LOGO
            ================================================= */}

            <Link
              to="/"
              onClick={handleNavClick}
              className="group flex shrink-0 items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-slate-950 text-white shadow-lg shadow-slate-900/10 transition-transform duration-200 group-hover:-rotate-3">
                <ShoppingBag
                  size={20}
                  strokeWidth={2.5}
                />
              </div>

              <div className="hidden sm:block">
                <div className="font-display text-[20px] font-bold tracking-[-0.04em] text-slate-950">
                  Shop
                  <span className="text-[#635BFF]">
                    Tech
                  </span>
                </div>

                <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Shop smarter
                </div>
              </div>
            </Link>

            {/* =================================================
                DESKTOP NAVIGATION
            ================================================= */}

            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#eeedff] text-[#635BFF]"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                    }`
                  }
                >
                  {link.label}

                  {link.highlight && (
                    <span className="ml-1.5 inline-flex h-1.5 w-1.5 rounded-full bg-rose-500 align-middle" />
                  )}
                </NavLink>
              ))}
            </nav>

            {/* =================================================
                DESKTOP SEARCH
            ================================================= */}

            <form
              onSubmit={handleSearch}
              className="relative hidden max-w-[330px] flex-1 lg:flex xl:max-w-[390px]"
            >
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                onFocus={() => setSearchOpen(true)}
                placeholder="Search products, brands..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-11 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#635BFF]/40 focus:bg-white focus:ring-4 focus:ring-[#635BFF]/10"
              />

              <span className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-400 xl:block">
                /
              </span>

              {searchOpen && (
                <div className="absolute left-0 right-0 top-[56px] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-900/10">
                  <div className="px-2 pb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                    Popular searches
                  </div>

                  <div className="space-y-1">
                    {[
                      "Headphones",
                      "Gaming",
                      "Smart watches",
                      "Sneakers",
                    ].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setSearch(item);
                          setSearchOpen(false);

                          navigate(
                            `/shop?search=${encodeURIComponent(
                              item
                            )}`
                          );
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
                      >
                        <span className="flex items-center gap-2.5">
                          <Search
                            size={14}
                            className="text-slate-400"
                          />
                          {item}
                        </span>

                        <ArrowRight
                          size={14}
                          className="text-slate-300"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </form>

            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="flex items-center gap-1.5">
              {/* Mobile search */}

              <button
                type="button"
                onClick={() =>
                  setSearchOpen((prev) => !prev)
                }
                className="st-icon-btn lg:hidden"
                aria-label="Search"
              >
                <Search size={19} />
              </button>

              {/* Wishlist */}

              <Link
                to="/wishlist"
                onClick={handleNavClick}
                className="group relative hidden sm:flex st-icon-btn"
                aria-label="Wishlist"
              >
                <Heart
                  size={19}
                  className="transition-transform group-hover:scale-110"
                />

                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white ring-2 ring-white">
                    {wishlistCount > 99
                      ? "99+"
                      : wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}

              <Link
                to="/cart"
                onClick={handleNavClick}
                className="group relative st-icon-btn"
                aria-label="Cart"
              >
                <ShoppingBag
                  size={19}
                  className="transition-transform group-hover:scale-110"
                />

                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#635BFF] px-1 text-[9px] font-bold text-white ring-2 ring-white">
                    {cartCount > 99
                      ? "99+"
                      : cartCount}
                  </span>
                )}
              </Link>

              {/* Profile */}

              <div
                ref={profileRef}
                className="relative hidden sm:block"
              >
                <button
                  type="button"
                  onClick={() =>
                    setProfileOpen(
                      (prev) => !prev
                    )
                  }
                  className="st-icon-btn"
                  aria-label="Account"
                >
                  <UserRound size={19} />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-[54px] w-[250px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
                    {isLoggedIn ? (
                      <>
                        <div className="border-b border-slate-100 bg-slate-50/70 p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eeedff] font-display font-bold text-[#635BFF]">
                              S
                            </div>

                            <div>
                              <div className="text-sm font-bold text-slate-950">
                                Sagar
                              </div>

                              <div className="text-xs text-slate-400">
                                Welcome back
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-2">
                          <Link
                            to="/profile"
                            onClick={
                              handleNavClick
                            }
                            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                          >
                            <User size={17} />
                            My Profile
                          </Link>

                          <Link
                            to="/orders"
                            onClick={
                              handleNavClick
                            }
                            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                          >
                            <Package size={17} />
                            My Orders
                          </Link>

                          <Link
                            to="/profile"
                            onClick={
                              handleNavClick
                            }
                            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                          >
                            <Settings size={17} />
                            Settings
                          </Link>

                          <button
                            type="button"
                            onClick={() =>
                              setProfileOpen(
                                false
                              )
                            }
                            className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-rose-600 hover:bg-rose-50"
                          >
                            <LogOut size={17} />
                            Logout
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="p-4">
                          <div className="mb-1 font-display text-base font-bold text-slate-950">
                            Welcome to ShopTech
                          </div>

                          <div className="text-xs leading-5 text-slate-400">
                            Sign in to track orders, save products and unlock
                            your shopping experience.
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 border-t border-slate-100 p-3">
                          <Link
                            to="/login"
                            onClick={
                              handleNavClick
                            }
                            className="flex min-h-10 items-center justify-center rounded-xl bg-slate-950 px-3 text-sm font-bold text-white transition hover:bg-slate-800"
                          >
                            Login
                          </Link>

                          <Link
                            to="/register"
                            onClick={
                              handleNavClick
                            }
                            className="flex min-h-10 items-center justify-center rounded-xl border border-slate-200 px-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                          >
                            Register
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Mobile menu */}

              <button
                type="button"
                onClick={() =>
                  setMenuOpen(
                    (prev) => !prev
                  )
                }
                className="st-icon-btn lg:hidden"
                aria-label="Menu"
              >
                {menuOpen ? (
                  <X size={20} />
                ) : (
                  <Menu size={20} />
                )}
              </button>
            </div>
          </div>

          {/* ===================================================
              MOBILE SEARCH
          =================================================== */}

          {searchOpen && (
            <div className="border-t border-slate-100 py-3 lg:hidden">
              <form
                onSubmit={handleSearch}
                className="relative"
              >
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  autoFocus
                  type="text"
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value
                    )
                  }
                  placeholder="Search products..."
                  className="st-input pl-11 pr-4"
                />
              </form>
            </div>
          )}
        </div>
      </header>

      {/* =====================================================
          MOBILE MENU
      ===================================================== */}

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm"
            onClick={() =>
              setMenuOpen(false)
            }
          />

          <div className="absolute left-0 right-0 top-[69px] max-h-[calc(100vh-69px)] overflow-y-auto border-b border-slate-200 bg-white">
            <div className="st-container py-5">
              {/* Navigation */}

              <div className="mb-6">
                <div className="mb-3 px-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Explore
                </div>

                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={
                        handleNavClick
                      }
                      className={({ isActive }) =>
                        `flex min-h-12 items-center justify-between rounded-xl px-4 text-sm font-semibold transition ${
                          isActive
                            ? "bg-[#eeedff] text-[#635BFF]"
                            : "text-slate-700 hover:bg-slate-50"
                        }`
                      }
                    >
                      <span className="flex items-center gap-2">
                        {link.label}

                        {link.highlight && (
                          <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                        )}
                      </span>

                      <ChevronDown
                        size={16}
                        className="-rotate-90 opacity-40"
                      />
                    </NavLink>
                  ))}
                </div>
              </div>

              {/* Quick actions */}

              <div className="mb-6 grid grid-cols-2 gap-3">
                <Link
                  to="/wishlist"
                  onClick={
                    handleNavClick
                  }
                  className="flex min-h-[76px] flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <Heart
                    size={19}
                    className="text-rose-500"
                  />

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-800">
                      Wishlist
                    </span>

                    <span className="text-xs font-bold text-slate-400">
                      {wishlistCount}
                    </span>
                  </div>
                </Link>

                <Link
                  to="/orders"
                  onClick={
                    handleNavClick
                  }
                  className="flex min-h-[76px] flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <Package
                    size={19}
                    className="text-[#635BFF]"
                  />

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-800">
                      My Orders
                    </span>

                    <ArrowRight
                      size={15}
                      className="text-slate-400"
                    />
                  </div>
                </Link>
              </div>

              {/* Account */}

              <div className="rounded-2xl bg-slate-950 p-5 text-white">
                {isLoggedIn ? (
                  <>
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 font-bold">
                        S
                      </div>

                      <div>
                        <div className="font-bold">
                          Welcome back
                        </div>

                        <div className="text-xs text-slate-400">
                          Manage your ShopTech account
                        </div>
                      </div>
                    </div>

                    <Link
                      to="/profile"
                      onClick={
                        handleNavClick
                      }
                      className="flex min-h-11 items-center justify-center rounded-xl bg-white text-sm font-bold text-slate-950"
                    >
                      Open profile
                    </Link>
                  </>
                ) : (
                  <>
                    <div className="mb-4">
                      <div className="font-display text-lg font-bold">
                        Shop smarter with ShopTech.
                      </div>

                      <div className="mt-1 text-xs leading-5 text-slate-400">
                        Create an account to save your wishlist, track orders
                        and checkout faster.
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to="/login"
                        onClick={
                          handleNavClick
                        }
                        className="flex min-h-11 items-center justify-center rounded-xl bg-white text-sm font-bold text-slate-950"
                      >
                        Login
                      </Link>

                      <Link
                        to="/register"
                        onClick={
                          handleNavClick
                        }
                        className="flex min-h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-bold text-white"
                      >
                        Register
                      </Link>
                    </div>
                  </>
                )}
              </div>

              <div className="py-5 text-center text-[11px] font-medium text-slate-400">
                Smart shopping. Better choices. ShopTech.
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;