import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const USER_BASE_URL = "http://localhost:5000/api/user/get";
  const PRODUCT_BASE_URL = "http://localhost:5000/api/products/get";
  const CATEGORY_BASE_URL = "http://localhost:5000/api/categories/get";

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${USER_BASE_URL}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();

      if (Array.isArray(data)) {
        setUsers(data);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${PRODUCT_BASE_URL}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();

      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${CATEGORY_BASE_URL}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();

      if (Array.isArray(data.categories)) {
        setCategories(data.categories);
      } else {
        setCategories([]);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchProducts();
    fetchCategories();
  }, []);

  const statCards = [
    {
      to: '/Users',
      label: 'Total Users',
      value: users.length,
      change: '+12%',
      accent: 'bg-[#eeedff] text-[#635BFF]',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M16 19v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1" />
          <circle cx="10" cy="7" r="3" />
          <path d="M20 19v-1a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    },
    {
      to: '/Product',
      label: 'Total Products',
      value: products.length,
      change: '+4%',
      accent: 'bg-[#e0f2fe] text-[#0284c7]',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M4 8.5 12 3l8 5.5v7L12 21l-8-5.5v-7Z" />
          <path d="M12 3v18" />
          <path d="m4 8.5 8 5.5 8-5.5" />
        </svg>
      )
    },
    {
      to: '/Category',
      label: 'Categories',
      value: categories.length,
      change: '0%',
      accent: 'bg-[#fef3c7] text-[#d97706]',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z" />
          <path d="M8 5v14" />
          <path d="M16 5v14" />
        </svg>
      )
    },
    {
      label: 'Total Revenue',
      value: '$48,250',
      change: '+18%',
      accent: 'bg-[#dcfce7] text-[#16a34a]',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M12 2v20" />
          <path d="M17 5.5c0-1.93-2.24-3.5-5-3.5S7 3.57 7 5.5 9.24 9 12 9s5 1.57 5 3.5S14.76 16 12 16s-5-1.57-5-3.5" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--st-bg)] p-6 md:p-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <div>
          <div className="st-badge mb-3 bg-[#eeedff] text-[#635BFF]">Overview</div>
          <h1 className="font-display text-3xl font-bold tracking-[-0.05em] text-slate-900 md:text-4xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">Welcome back! Here is a summary of your store's performance.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => (
            <div key={card.label}>
              {card.to ? (
                <Link to={card.to} className="block h-full rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-500">{card.label}</span>
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${card.accent}`}>
                      {card.icon}
                    </span>
                  </div>
                  <div className="mt-5 flex items-end justify-between gap-3">
                    <h3 className="font-display text-3xl font-bold tracking-[-0.05em] text-slate-900">{card.value}</h3>
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700">{card.change}</span>
                  </div>
                </Link>
              ) : (
                <div className="h-full rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-500">{card.label}</span>
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${card.accent}`}>
                      {card.icon}
                    </span>
                  </div>
                  <div className="mt-5 flex items-end justify-between gap-3">
                    <h3 className="font-display text-3xl font-bold tracking-[-0.05em] text-slate-900">{card.value}</h3>
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700">{card.change}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
            <h3 className="font-display text-2xl font-bold tracking-[-0.04em] text-slate-900">Recent Activity</h3>
            <button className="text-sm font-semibold text-[#635BFF] transition hover:text-[#5148e5]">View All</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Activity</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50/70">
                  <td className="px-6 py-4 font-semibold text-slate-900">New user registered (John Doe)</td>
                  <td className="px-6 py-4">User</td>
                  <td className="px-6 py-4 text-slate-500">Today, 2:45 PM</td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">Completed</span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="px-6 py-4 font-semibold text-slate-900">Updated product Apple MacBook Pro</td>
                  <td className="px-6 py-4">Product</td>
                  <td className="px-6 py-4 text-slate-500">Yesterday, 4:10 PM</td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">Completed</span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="px-6 py-4 font-semibold text-slate-900">Added new banner (Summer Sale)</td>
                  <td className="px-6 py-4">Banner</td>
                  <td className="px-6 py-4 text-slate-500">July 28, 2026</td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">Completed</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;