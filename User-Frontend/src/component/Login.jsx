import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiLock, FiMail, FiShoppingBag } from 'react-icons/fi'

const Login = () => {
  return (
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="section-shell">
        <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] lg:grid-cols-2">
          <div className="hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,216,20,0.35),transparent_25%),linear-gradient(135deg,#131921_0%,#1f2937_100%)] p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ffd814] text-xl font-black text-slate-900">
                <FiShoppingBag />
              </div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#ffd814]">Welcome back</p>
              <h1 className="mt-4 text-4xl font-black">Sign in to your account</h1>
              <p className="mt-4 max-w-md text-slate-300">
                Shop trending essentials, track your orders and unlock exclusive deals in seconds.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="text-sm text-slate-300">New customer?</p>
              <Link to="/register" className="mt-3 inline-flex items-center gap-2 font-semibold text-[#ffd814]">
                Create account <FiArrowRight />
              </Link>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <div className="mb-8 text-center lg:text-left">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b45309]">Login</p>
              <h2 className="mt-3 text-3xl font-black text-slate-900">Access your account</h2>
            </div>

            <form className="space-y-5">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-[#f59e0b] focus-within:bg-white">
                  <FiMail className="text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full border-0 bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-[#f59e0b] focus-within:bg-white">
                  <FiLock className="text-slate-400" />
                  <input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="w-full border-0 bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-[#f59e0b] focus:ring-[#f59e0b]" />
                  Remember me
                </label>
                <Link to="/" className="font-semibold text-[#b45309] hover:text-[#d97706]">
                  Forgot password?
                </Link>
              </div>

              <Link to="/" className="block w-full">
                <button type="submit" className="amazon-btn w-full rounded-2xl px-5 py-3.5 text-base">
                  Sign in
                </button>
              </Link>

              <div className="text-center text-sm text-slate-500">
                Don’t have an account?{' '}
                <Link to="/register" className="font-bold text-[#b45309] hover:text-[#d97706]">
                  Create one
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Login
