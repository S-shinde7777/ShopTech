import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import { saveAuthState } from "../utils/auth";


const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [rememberMe, setRememberMe] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      setError(
        "Please enter your email and password."
      );
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      setError(
        "Please enter a valid email address."
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/user/login",
        {
          email: formData.email,
          password: formData.password,
        },
        { withCredentials: true }
      );

      const userData = response?.data?.data || response?.data?.user || {};
      const token = response?.data?.token || "";

      saveAuthState(userData, token);

      setLoading(false);
      navigate("/");
    } catch (loginError) {
      setLoading(false);
      const message =
        loginError?.response?.data?.message ||
        "Login failed. Please try again.";
      setError(message);
    }
  };

  return (
    <div className="min-h-[calc(100vh-76px)] bg-[#f7f8fc]">
      <div className="st-container flex min-h-[calc(100vh-76px)] items-center py-8 sm:py-12">
        <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_25px_80px_rgba(16,24,40,0.10)] lg:grid-cols-2">
          {/* =================================================
              LEFT BRAND PANEL
          ================================================= */}

          <div className="relative hidden overflow-hidden bg-slate-950 lg:block">
            {/* Glow */}

            <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-indigo-600/25 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />

            <div className="relative flex h-full min-h-[680px] flex-col justify-between p-10 xl:p-12">
              {/* Logo */}

              <Link
                to="/"
                className="inline-flex w-fit items-center gap-2.5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white text-slate-950">
                  <ShoppingBag
                    size={20}
                    strokeWidth={2.5}
                  />
                </div>

                <div>
                  <div className="font-display text-xl font-bold tracking-[-0.04em] text-white">
                    Shop
                    <span className="text-indigo-300">
                      Tech
                    </span>
                  </div>

                  <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Shop smarter
                  </div>
                </div>
              </Link>

              {/* Main */}

              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/70">
                  <Sparkles
                    size={11}
                    className="text-indigo-300"
                  />

                  Welcome back
                </div>

                <h1 className="mt-6 max-w-md font-display text-5xl font-bold leading-[0.95] tracking-[-0.06em] text-white xl:text-6xl">
                  Good to see you
                  <br />
                  <span className="text-indigo-300">
                    again.
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
                  Sign in to keep your wishlist, track orders and continue
                  your ShopTech experience.
                </p>

                {/* Benefits */}

                <div className="mt-8 space-y-3">
                  <Benefit
                    title="Track every order"
                    description="Know where your purchases are."
                  />

                  <Benefit
                    title="Save your favorites"
                    description="Keep products ready for later."
                  />

                  <Benefit
                    title="Checkout faster"
                    description="Your details stay ready when you need them."
                  />
                </div>
              </div>

              <div className="text-[10px] font-medium text-slate-500">
                Smart shopping. Better choices. ShopTech.
              </div>
            </div>
          </div>

          {/* =================================================
              FORM SIDE
          ================================================= */}

          <div className="p-5 sm:p-8 md:p-10 lg:p-12">
            {/* Mobile logo */}

            <Link
              to="/"
              className="mb-8 flex w-fit items-center gap-2.5 lg:hidden"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-slate-950 text-white">
                <ShoppingBag size={18} />
              </div>

              <div>
                <div className="font-display text-lg font-bold tracking-[-0.04em] text-slate-950">
                  Shop
                  <span className="text-[#635BFF]">
                    Tech
                  </span>
                </div>

                <div className="text-[8px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Shop smarter
                </div>
              </div>
            </Link>

            <div className="max-w-md">
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#635BFF]">
                Sign in
              </div>

              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Welcome back.
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Enter your details to continue shopping.
              </p>
            </div>

            {/* Error */}

            {error && (
              <div className="mt-6 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs font-semibold leading-5 text-rose-700">
                {error}
              </div>
            )}

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-5"
            >
              {/* Email */}

              <label className="block">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                  Email address
                </span>

                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#635BFF]/40 focus:bg-white focus:ring-4 focus:ring-[#635BFF]/10"
                  />
                </div>
              </label>

              {/* Password */}

              <label className="block">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                  Password
                </span>

                <div className="relative">
                  <LockKeyhole
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#635BFF]/40 focus:bg-white focus:ring-4 focus:ring-[#635BFF]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (current) => !current
                      )
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>
              </label>

              {/* Options */}

              <div className="flex items-center justify-between gap-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(
                        event.target.checked
                      )
                    }
                    className="h-4 w-4 rounded accent-[#635BFF]"
                  />

                  <span className="text-[10px] font-semibold text-slate-500 sm:text-xs">
                    Remember me
                  </span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    /*
                      Forgot password flow later.
                    */
                  }}
                  className="text-[10px] font-bold text-[#635BFF] sm:text-xs"
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit */}

              <button
                type="submit"
                disabled={loading}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-[#635BFF] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Security */}

            <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-slate-50 px-3.5 py-3">
              <ShieldCheck
                size={15}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <p className="text-[10px] leading-5 text-slate-500">
                Your account information stays protected with a secure
                authentication flow.
              </p>
            </div>

            {/* Register */}

            <div className="mt-7 text-center text-xs text-slate-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-[#635BFF] hover:text-[#5148E5]"
              >
                Create one
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   BENEFIT
========================================================= */

const Benefit = ({
  title,
  description,
}) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-indigo-300">
        <ShieldCheck size={14} />
      </div>

      <div>
        <div className="text-xs font-bold text-white">
          {title}
        </div>

        <div className="mt-0.5 text-[10px] text-slate-500">
          {description}
        </div>
      </div>
    </div>
  );
};

export default Login;