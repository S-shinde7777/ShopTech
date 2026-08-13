import { NavLink } from "react-router-dom";
import {
  Home,
  LayoutGrid,
  Heart,
  ShoppingBag,
  UserRound,
} from "lucide-react";

const MobileNav = () => {
  // Temporary UI values.
  // Later these will come from WishlistContext / CartContext / AuthContext.
  const cartCount = 2;
  const wishlistCount = 3;

  const navItems = [
    {
      label: "Home",
      path: "/",
      icon: Home,
    },
    {
      label: "Categories",
      path: "/categories",
      icon: LayoutGrid,
    },
    {
      label: "Wishlist",
      path: "/wishlist",
      icon: Heart,
      badge: wishlistCount,
    },
    {
      label: "Cart",
      path: "/cart",
      icon: ShoppingBag,
      badge: cartCount,
    },
    {
      label: "Account",
      path: "/profile",
      icon: UserRound,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-xl lg:hidden mobile-safe-bottom">
      <div className="mx-auto grid max-w-xl grid-cols-5">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative flex min-h-[66px] flex-col items-center justify-center gap-1 transition ${
                  isActive
                    ? "text-[#635BFF]"
                    : "text-slate-400 active:text-slate-700"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active indicator */}

                  <span
                    className={`absolute top-0 h-[3px] w-8 rounded-b-full bg-[#635BFF] transition-all ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "scale-50 opacity-0"
                    }`}
                  />

                  {/* Icon wrapper */}

                  <span
                    className={`relative flex h-8 w-11 items-center justify-center rounded-xl transition ${
                      isActive ? "bg-[#eeedff]" : ""
                    }`}
                  >
                    <Icon
                      size={19}
                      strokeWidth={isActive ? 2.5 : 2}
                    />

                    {item.badge > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#635BFF] px-1 text-[8px] font-bold text-white ring-2 ring-white">
                        {item.badge > 9 ? "9+" : item.badge}
                      </span>
                    )}
                  </span>

                  {/* Label */}

                  <span
                    className={`text-[10px] font-semibold ${
                      isActive
                        ? "text-[#635BFF]"
                        : "text-slate-400"
                    }`}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;