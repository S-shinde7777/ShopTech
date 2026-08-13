import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await axios.post("http://localhost:5000/api/admin/login", formData);

      if (data.success) {
        if (data.token) localStorage.setItem("adminToken", data.token);
        if (data.admin) localStorage.setItem("admin", JSON.stringify(data.admin));

        navigate("/");
      } else {
        setError(data.message || "Login failed");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(99,91,255,0.12),_transparent_30%),_#f7f8fc] p-6">
      <div className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#eeedff] text-[#635BFF] shadow-sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-7 w-7">
              <path d="M6 7h12l-1.5 12h-9L6 7Z" />
              <path d="M9 7V5.5A3 3 0 0 1 12 2.5a3 3 0 0 1 3 3V7" />
            </svg>
          </div>

          <div className="font-display text-3xl font-bold tracking-[-0.05em] text-slate-900">
            Shop<span className="text-[#635BFF]">Tech</span>
          </div>

          <p className="mt-2 text-sm text-slate-500">Admin portal access</p>
        </div>

        {error && (
          <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Email Address
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-4 focus:ring-[#eeedff]"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Password
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#635BFF] focus:bg-white focus:ring-4 focus:ring-[#eeedff]"
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-slate-600">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-[#635BFF] focus:ring-[#635BFF]" />
              <span>Remember me</span>
            </label>

            <a href="#" className="font-medium text-[#635BFF] transition hover:text-[#5148e5]">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full rounded-2xl bg-gradient-to-r from-[#635BFF] to-[#8b5cf6] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(99,91,255,0.25)] transition hover:translate-y-[-1px] hover:shadow-[0_14px_28px_rgba(99,91,255,0.28)] ${loading ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}`}
          >
            {loading ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;