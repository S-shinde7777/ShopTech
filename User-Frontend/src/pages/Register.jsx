import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserRound,
} from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [acceptedTerms, setAcceptedTerms] =
    useState(false);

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

  const validateForm = () => {
    const {
      firstName,
      lastName,
      email,
      phone,
      password,
      confirmPassword,
    } = formData;

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      setError(
        "Please fill in all required fields."
      );
      return false;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )
    ) {
      setError(
        "Please enter a valid email address."
      );
      return false;
    }

    if (!/^\d{10}$/.test(phone)) {
      setError(
        "Please enter a valid 10-digit phone number."
      );
      return false;
    }

    if (password.length < 6) {
      setError(
        "Password must contain at least 6 characters."
      );
      return false;
    }

    if (password !== confirmPassword) {
      setError(
        "Passwords do not match."
      );
      return false;
    }

    if (!acceptedTerms) {
      setError(
        "Please accept the terms and conditions to continue."
      );
      return false;
    }

    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError("");

    try {
      await axios.post("http://localhost:5000/api/user/register", {
        FirstName: formData.firstName,
        LastName: formData.lastName,
        email: formData.email,
        PhoneNo: formData.phone,
        password: formData.password,
        address: "",
      });

      setLoading(false);
      navigate("/login");
    } catch (registerError) {
      setLoading(false);
      const message =
        registerError?.response?.data?.message ||
        "Registration failed. Please try again.";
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

            <div className="relative flex h-full min-h-[760px] flex-col justify-between p-10 xl:p-12">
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

              {/* Main content */}

              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/70">
                  <Sparkles
                    size={11}
                    className="text-indigo-300"
                  />

                  Join ShopTech
                </div>

                <h1 className="mt-6 max-w-md font-display text-5xl font-bold leading-[0.95] tracking-[-0.06em] text-white xl:text-6xl">
                  Your shopping
                  <br />
                  <span className="text-indigo-300">
                    starts here.
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
                  Create your account and make every ShopTech visit more
                  personal, faster and easier.
                </p>

                {/* Benefits */}

                <div className="mt-8 space-y-3">
                  <Benefit
                    title="Keep your favorites"
                    description="Save products to your wishlist."
                  />

                  <Benefit
                    title="Track every purchase"
                    description="See your orders and delivery status."
                  />

                  <Benefit
                    title="Checkout faster"
                    description="Keep your details ready for future orders."
                  />

                  <Benefit
                    title="Discover better deals"
                    description="Stay close to products and offers you care about."
                  />
                </div>
              </div>

              <div className="text-[10px] font-medium text-slate-500">
                Smart shopping. Better choices. ShopTech.
              </div>
            </div>
          </div>

          {/* =================================================
              FORM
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
                Create account
              </div>

              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Let's get you started.
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Create your ShopTech account in a few simple steps.
              </p>
            </div>

            {/* Error */}

            {error && (
              <div className="mt-6 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs font-semibold leading-5 text-rose-700">
                {error}
              </div>
            )}

            {/* =================================================
                FORM
            ================================================= */}

            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-5"
            >
              {/* Names */}

              <div className="grid gap-4 sm:grid-cols-2">
                <AuthInput
                  label="First name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First name"
                  icon={UserRound}
                  autoComplete="given-name"
                />

                <AuthInput
                  label="Last name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  icon={UserRound}
                  autoComplete="family-name"
                />
              </div>

              {/* Email */}

              <AuthInput
                label="Email address"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                type="email"
                icon={Mail}
                autoComplete="email"
              />

              {/* Phone */}

              <AuthInput
                label="Phone number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                type="tel"
                icon={Phone}
                maxLength={10}
                autoComplete="tel"
              />

              {/* Password */}

              <PasswordInput
                label="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                showPassword={showPassword}
                onToggle={() =>
                  setShowPassword(
                    (current) => !current
                  )
                }
                autoComplete="new-password"
              />

              {/* Password requirements */}

              <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3">
                <PasswordRule
                  valid={
                    formData.password.length >=
                    6
                  }
                  text="6+ characters"
                />

                <PasswordRule
                  valid={
                    /[A-Z]/.test(
                      formData.password
                    )
                  }
                  text="One uppercase letter"
                />

                <PasswordRule
                  valid={
                    /\d/.test(
                      formData.password
                    )
                  }
                  text="One number"
                />

                <PasswordRule
                  valid={
                    formData.password.length >
                      0 &&
                    formData.password ===
                      formData.confirmPassword
                  }
                  text="Passwords match"
                />
              </div>

              {/* Confirm password */}

              <PasswordInput
                label="Confirm password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat your password"
                showPassword={
                  showConfirmPassword
                }
                onToggle={() =>
                  setShowConfirmPassword(
                    (current) => !current
                  )
                }
                autoComplete="new-password"
              />

              {/* Terms */}

              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(event) =>
                    setAcceptedTerms(
                      event.target.checked
                    )
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#635BFF]"
                />

                <span className="text-[10px] leading-5 text-slate-500 sm:text-xs">
                  I agree to ShopTech's{" "}
                  <button
                    type="button"
                    className="font-bold text-[#635BFF]"
                  >
                    Terms
                  </button>{" "}
                  and{" "}
                  <button
                    type="button"
                    className="font-bold text-[#635BFF]"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
              </label>

              {/* Submit */}

              <button
                type="submit"
                disabled={loading}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-[#635BFF] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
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
                Your account credentials are handled through a secure
                authentication flow.
              </p>
            </div>

            {/* Login */}

            <div className="mt-7 text-center text-xs text-slate-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-[#635BFF] hover:text-[#5148E5]"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   AUTH INPUT
========================================================= */

const AuthInput = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
  maxLength,
  autoComplete,
}) => {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
        {label}
      </span>

      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
        )}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
          autoComplete={autoComplete}
          className={`h-12 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#635BFF]/40 focus:bg-white focus:ring-4 focus:ring-[#635BFF]/10 ${
            Icon ? "pl-10" : "pl-4"
          }`}
        />
      </div>
    </label>
  );
};

/* =========================================================
   PASSWORD INPUT
========================================================= */

const PasswordInput = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  showPassword,
  onToggle,
  autoComplete,
}) => {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
        {label}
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
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#635BFF]/40 focus:bg-white focus:ring-4 focus:ring-[#635BFF]/10"
        />

        <button
          type="button"
          onClick={onToggle}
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
  );
};

/* =========================================================
   PASSWORD RULE
========================================================= */

const PasswordRule = ({
  valid,
  text,
}) => {
  return (
    <div
      className={`flex items-center gap-2 text-[9px] font-semibold ${
        valid
          ? "text-emerald-600"
          : "text-slate-400"
      }`}
    >
      <span
        className={`flex h-4 w-4 items-center justify-center rounded-full ${
          valid
            ? "bg-emerald-100"
            : "bg-slate-200"
        }`}
      >
        <Check size={10} strokeWidth={3} />
      </span>

      {text}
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
        <Check
          size={14}
          strokeWidth={2.5}
        />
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

export default Register;