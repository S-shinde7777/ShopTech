import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  ChevronRight,
  Edit3,
  Heart,
  LockKeyhole,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  Save,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import {
  buildProfileFromUser,
  clearAuthState,
  getAuthState,
  getDisplayName,
  getInitials,
} from "../utils/auth";

const Profile = () => {
  const navigate = useNavigate();
  const { totalWishlistItems } = useWishlist();
  const { totalItems } = useCart();

  const [editing, setEditing] = useState(false);
  const [authState, setAuthState] = useState(getAuthState());

  const [profile, setProfile] = useState(() => {
    const { user } = getAuthState();
    return buildProfileFromUser(user || {});
  });

  const [notifications, setNotifications] =
    useState(true);

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const handleAuthUpdate = () => {
      const nextState = getAuthState();
      setAuthState(nextState);
      setProfile(buildProfileFromUser(nextState.user || {}));
    };

    window.addEventListener("auth:updated", handleAuthUpdate);
    return () => window.removeEventListener("auth:updated", handleAuthUpdate);
  }, []);

  useEffect(() => {
    if (!authState.isLoggedIn) {
      navigate("/login");
    }
  }, [authState.isLoggedIn, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((current) => ({
      ...current,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setEditing(false);

    /*
      Later:
      PUT /api/user/profile
    */
  };

  const fullName = getDisplayName(authState.user || profile);
  const initials = getInitials(authState.user || profile);

  return (
    <div className="st-container pb-20 pt-5 sm:pt-8">
      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div className="mb-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eeedff] text-[#635BFF]">
            <UserRound size={18} />
          </div>

          <div>
            <h1 className="font-display text-2xl font-bold tracking-[-0.04em] text-slate-950 sm:text-3xl">
              My account
            </h1>

            <p className="mt-0.5 text-xs font-medium text-slate-400">
              Manage your profile, orders and preferences.
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          ACCOUNT HERO
      ===================================================== */}

      <section className="relative overflow-hidden rounded-[28px] bg-slate-950 p-5 text-white shadow-2xl shadow-slate-900/10 sm:p-7 lg:p-9">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            {/* Avatar */}

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-white/10 font-display text-xl font-bold text-white ring-1 ring-white/10 sm:h-20 sm:w-20 sm:text-2xl">
              {initials || "U"}
            </div>

            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-indigo-300">
                ShopTech member
              </div>

              <h2 className="mt-1 truncate font-display text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
                {fullName || "User"}
              </h2>

              <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                <Mail size={13} />
                {profile.email}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setEditing((current) => !current)
            }
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-xl bg-white px-4 text-xs font-bold text-slate-950 transition hover:bg-slate-100"
          >
            {editing ? (
              <>
                <X size={15} />
                Cancel
              </>
            ) : (
              <>
                <Edit3 size={15} />
                Edit profile
              </>
            )}
          </button>
        </div>
      </section>

      {/* =====================================================
          QUICK STATS
      ===================================================== */}

      <section className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <QuickStat
          icon={Package}
          value="4"
          label="Total orders"
          link="/orders"
        />

        <QuickStat
          icon={Heart}
          value={totalWishlistItems}
          label="Wishlist"
          link="/wishlist"
        />

        <QuickStat
          icon={ShoppingBagIcon}
          value={totalItems}
          label="Cart items"
          link="/cart"
        />

        <QuickStat
          icon={ShieldCheck}
          value="Active"
          label="Account status"
        />
      </section>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_340px] lg:items-start">
        {/* ===================================================
            PROFILE DETAILS
        =================================================== */}

        <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold tracking-[-0.025em] text-slate-950">
                Personal information
              </h2>

              <p className="mt-1 text-[10px] text-slate-400">
                Keep your account details up to date.
              </p>
            </div>

            {saved && (
              <div className="st-badge st-badge-success">
                Saved
              </div>
            )}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <ProfileField
              label="First name"
              name="firstName"
              value={profile.firstName}
              onChange={handleChange}
              disabled={!editing}
            />

            <ProfileField
              label="Last name"
              name="lastName"
              value={profile.lastName}
              onChange={handleChange}
              disabled={!editing}
            />

            <ProfileField
              label="Email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              disabled={!editing}
              icon={Mail}
              type="email"
            />

            <ProfileField
              label="Phone"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              disabled={!editing}
              icon={Phone}
              type="tel"
              maxLength={10}
            />

            <div className="sm:col-span-2">
              <ProfileField
                label="Address"
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={!editing}
                icon={MapPin}
              />
            </div>

            <ProfileField
              label="Pincode"
              name="pincode"
              value={profile.pincode}
              onChange={handleChange}
              disabled={!editing}
              maxLength={6}
            />
          </div>

          {editing && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleSave}
                className="st-btn-primary"
              >
                <Save size={15} />
                Save changes
              </button>
            </div>
          )}
        </section>

        {/* ===================================================
            SIDE ACTIONS
        =================================================== */}

        <aside className="space-y-3">
          <AccountAction
            icon={Package}
            title="My orders"
            description="Track and review your purchases"
            link="/orders"
          />

          <AccountAction
            icon={Heart}
            title="Wishlist"
            description="View the products you've saved"
            link="/wishlist"
            badge={totalWishlistItems}
          />

          <AccountAction
            icon={ShoppingBagIcon}
            title="Shopping cart"
            description="Continue where you left off"
            link="/cart"
            badge={totalItems}
          />

          <AccountAction
            icon={MapPin}
            title="Delivery details"
            description="Manage your saved address"
            link="/profile"
          />
        </aside>
      </div>

      {/* =====================================================
          PREFERENCES
      ===================================================== */}

      <section className="mt-5 rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-6">
        <div>
          <h2 className="font-display text-lg font-bold tracking-[-0.025em] text-slate-950">
            Preferences & security
          </h2>

          <p className="mt-1 text-[10px] text-slate-400">
            Control notifications and account security.
          </p>
        </div>

        <div className="mt-6 divide-y divide-slate-100">
          <PreferenceRow
            icon={Bell}
            title="Shopping notifications"
            description="Receive updates about offers and order activity."
            enabled={notifications}
            onToggle={() =>
              setNotifications(
                (current) => !current
              )
            }
          />

          <PreferenceLink
            icon={LockKeyhole}
            title="Password & security"
            description="Manage your login credentials and security."
            action="Manage"
          />

          <PreferenceLink
            icon={ShieldCheck}
            title="Account privacy"
            description="Review how your account information is handled."
            action="Review"
          />
        </div>
      </section>

      {/* =====================================================
          HELP
      ===================================================== */}

      <section className="mt-5 overflow-hidden rounded-[24px] bg-[#eeedff] p-5 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-display text-lg font-bold tracking-[-0.03em] text-slate-950">
              Need help with something?
            </div>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Our support section can help with orders, delivery, returns and
              more.
            </p>
          </div>

          <Link
            to="/contact"
            className="st-btn-primary w-fit"
          >
            Visit support
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* =====================================================
          LOGOUT
      ===================================================== */}

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => {
            clearAuthState();
            setAuthState(getAuthState());
            navigate("/login");
          }}
          className="flex min-h-10 items-center gap-2 rounded-xl px-4 text-xs font-bold text-rose-500 transition hover:bg-rose-50"
        >
          <LogOut size={15} />
          Log out
        </button>
      </div>
    </div>
  );
};

/* =========================================================
   PROFILE FIELD
========================================================= */

const ProfileField = ({
  label,
  name,
  value,
  onChange,
  disabled,
  icon: Icon,
  type = "text",
  maxLength,
}) => {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
        {label}
      </span>

      <div className="relative">
        {Icon && (
          <Icon
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
        )}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          maxLength={maxLength}
          className={`h-11 w-full rounded-xl border px-3.5 text-sm outline-none transition ${
            Icon ? "pl-10" : ""
          } ${
            disabled
              ? "border-slate-100 bg-slate-50 text-slate-500"
              : "border-slate-200 bg-white text-slate-900 focus:border-[#635BFF]/40 focus:ring-4 focus:ring-[#635BFF]/10"
          }`}
        />
      </div>
    </label>
  );
};

/* =========================================================
   QUICK STAT
========================================================= */

const QuickStat = ({
  icon: Icon,
  value,
  label,
  link,
}) => {
  const content = (
    <>
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eeedff] text-[#635BFF]">
        <Icon size={16} />
      </div>

      <div className="mt-4 font-display text-xl font-bold tracking-[-0.04em] text-slate-950">
        {value}
      </div>

      <div className="mt-0.5 text-[9px] font-bold text-slate-400 sm:text-[10px]">
        {label}
      </div>
    </>
  );

  if (!link) {
    return (
      <div className="rounded-[20px] border border-slate-200 bg-white p-4 shadow-[0_2px_12px_rgba(16,24,40,0.04)]">
        {content}
      </div>
    );
  }

  return (
    <Link
      to={link}
      className="rounded-[20px] border border-slate-200 bg-white p-4 shadow-[0_2px_12px_rgba(16,24,40,0.04)] transition hover:-translate-y-0.5 hover:shadow-md"
    >
      {content}
    </Link>
  );
};

/* =========================================================
   ACCOUNT ACTION
========================================================= */

const AccountAction = ({
  icon: Icon,
  title,
  description,
  link,
  badge,
}) => {
  return (
    <Link
      to={link}
      className="group flex items-center gap-3 rounded-[20px] border border-slate-200 bg-white p-4 shadow-[0_2px_12px_rgba(16,24,40,0.04)] transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition group-hover:bg-[#eeedff] group-hover:text-[#635BFF]">
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="text-xs font-bold text-slate-900">
          {title}
        </div>

        <div className="mt-1 line-clamp-1 text-[10px] text-slate-400">
          {description}
        </div>
      </div>

      {badge !== undefined ? (
        <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#eeedff] px-1.5 text-[9px] font-bold text-[#635BFF]">
          {badge}
        </span>
      ) : (
        <ChevronRight
          size={15}
          className="text-slate-300 transition group-hover:translate-x-0.5"
        />
      )}
    </Link>
  );
};

/* =========================================================
   PREFERENCE TOGGLE
========================================================= */

const PreferenceRow = ({
  icon: Icon,
  title,
  description,
  enabled,
  onToggle,
}) => {
  return (
    <div className="flex items-center gap-3 py-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-600">
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="text-xs font-bold text-slate-900">
          {title}
        </div>

        <div className="mt-1 text-[10px] leading-5 text-slate-400 sm:text-xs">
          {description}
        </div>
      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-label={`Toggle ${title}`}
        className={`relative h-7 w-12 shrink-0 rounded-full p-1 transition ${
          enabled
            ? "bg-[#635BFF]"
            : "bg-slate-200"
        }`}
      >
        <span
          className={`block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
            enabled
              ? "translate-x-5"
              : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
};

/* =========================================================
   PREFERENCE LINK
========================================================= */

const PreferenceLink = ({
  icon: Icon,
  title,
  description,
  action,
}) => {
  return (
    <button
      type="button"
      className="group flex w-full items-center gap-3 py-4 text-left"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition group-hover:bg-[#eeedff] group-hover:text-[#635BFF]">
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="text-xs font-bold text-slate-900">
          {title}
        </div>

        <div className="mt-1 text-[10px] leading-5 text-slate-400 sm:text-xs">
          {description}
        </div>
      </div>

      <span className="text-[10px] font-bold text-[#635BFF]">
        {action}
      </span>
    </button>
  );
};

/* =========================================================
   SHOPPING BAG ICON
========================================================= */

const ShoppingBagIcon = (props) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  );
};

export default Profile;