import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiLock, FiMail, FiMapPin, FiUser, FiPhone } from 'react-icons/fi'

const Register = () => {
  return (
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="section-shell">
        <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] lg:grid-cols-2">
          <div className="hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,216,20,0.35),transparent_25%),linear-gradient(135deg,#131921_0%,#1f2937_100%)] p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ffd814] text-xl font-black text-slate-900">
                <FiUser />
              </div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#ffd814]">Create account</p>
              <h1 className="mt-4 text-4xl font-black">Start shopping smarter</h1>
              <p className="mt-4 max-w-md text-slate-300">
                Join today to unlock faster checkout, exclusive offers and personalized recommendations.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="text-sm text-slate-300">Already a customer?</p>
              <Link to="/login" className="mt-3 inline-flex items-center gap-2 font-semibold text-[#ffd814]">
                Sign in <FiArrowRight />
              </Link>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <div className="mb-8 text-center lg:text-left">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b45309]">Register</p>
              <h2 className="mt-3 text-3xl font-black text-slate-900">Create your account</h2>
            </div>

            <form className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="mb-2 block text-sm font-semibold text-slate-700">First name</label>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-[#f59e0b] focus-within:bg-white">
                    <FiUser className="text-slate-400" />
                    <input id="firstName" type="text" placeholder="First name" className="w-full border-0 bg-transparent text-slate-800 outline-none placeholder:text-slate-400" required />
                  </div>
                </div>

                <div>
                  <label htmlFor="lastName" className="mb-2 block text-sm font-semibold text-slate-700">Last name</label>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-[#f59e0b] focus-within:bg-white">
                    <FiUser className="text-slate-400" />
                    <input id="lastName" type="text" placeholder="Last name" className="w-full border-0 bg-transparent text-slate-800 outline-none placeholder:text-slate-400" required />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="registerEmail" className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-[#f59e0b] focus-within:bg-white">
                  <FiMail className="text-slate-400" />
                  <input id="registerEmail" type="email" placeholder="you@example.com" className="w-full border-0 bg-transparent text-slate-800 outline-none placeholder:text-slate-400" required />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-slate-700">Phone number</label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-[#f59e0b] focus-within:bg-white">
                  <FiPhone className="text-slate-400" />
                  <input id="phone" type="tel" placeholder="+91 98765 43210" className="w-full border-0 bg-transparent text-slate-800 outline-none placeholder:text-slate-400" required />
                </div>
              </div>

              <div>
                <label htmlFor="address" className="mb-2 block text-sm font-semibold text-slate-700">Address</label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-[#f59e0b] focus-within:bg-white">
                  <FiMapPin className="text-slate-400" />
                  <input id="address" type="text" placeholder="Your address" className="w-full border-0 bg-transparent text-slate-800 outline-none placeholder:text-slate-400" required />
                </div>
              </div>

              <div>
                <label htmlFor="registerPassword" className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-[#f59e0b] focus-within:bg-white">
                  <FiLock className="text-slate-400" />
                  <input id="registerPassword" type="password" placeholder="Create a password" className="w-full border-0 bg-transparent text-slate-800 outline-none placeholder:text-slate-400" required />
                </div>
              </div>

              <div className="flex items-start gap-2 text-sm text-slate-600">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-[#f59e0b] focus:ring-[#f59e0b]" required />
                <span>
                  I agree to the terms and conditions and privacy policy.
                </span>
              </div>

              <Link to="/login" className="block w-full">
                <button type="submit" className="amazon-btn w-full rounded-2xl px-5 py-3.5 text-base">
                  Create account
                </button>
              </Link>

              <div className="text-center text-sm text-slate-500">
                Already have an account?{' '}
                <Link to="/login" className="font-bold text-[#b45309] hover:text-[#d97706]">
                  Sign in
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Register