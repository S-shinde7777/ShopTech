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
  
        // Yahan data.categories use karenge kyunki array 'categories' key ke andar hai
        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          setUsers([]); // Fallback agar data na aaye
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
  
        // Yahan data.categories use karenge kyunki array 'categories' key ke andar hai
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setProducts([]); // Fallback agar data na aaye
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
  
        // Yahan data.categories use karenge kyunki array 'categories' key ke andar hai
        if (Array.isArray(data.categories)) {
          setCategories(data.categories);
        } else {
          setCategories([]); // Fallback agar data na aaye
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
    
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back! Here is a summary of your store's performance.</p>
        </div>

        {/* Stats Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1 */}
          <Link to='/Users'>
          <div className="bg-white p-6 rounded-2xl shadow-xl shadow-gray-100 border hover:shadow-gray-300 border-gray-100">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500">Total Users</span>
              <span className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 19h4a1 1 0 0 0 1-1v-1a3 3 0 0 0-3-3h-2m-2.236-4a3 3 0 1 0 0-4M3 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <h3 className="text-2xl font-bold text-gray-900">{users.length}</h3>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+12%</span>
            </div>
          </div>
</Link>
          {/* Card 2 */}
               <Link to='/Product'>
          <div className="bg-white p-6 rounded-2xl shadow-xl shadow-gray-100 border hover:shadow-gray-300 border-gray-100">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500">Total Products</span>
              <span className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 13h3.439a.991.991 0 0 1 .908.6 3.978 3.978 0 0 0 7.306 0 .99.99 0 0 1 .908-.6H20M4 13v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6M4 13l2-9h12l2 9M9 7h6m-7 3h8" />
                </svg>
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <h3 className="text-2xl font-bold text-gray-900">{products.length}</h3>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+4%</span>
            </div>
          </div>
</Link>
          {/* Card 3 */}
               <Link to='/Category'>
          <div className="bg-white p-6 rounded-2xl shadow-xl shadow-gray-100 border hover:shadow-gray-300 border-gray-100">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500">Categories</span>
              <span className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v14M9 5v14M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
                </svg>
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <h3 className="text-2xl font-bold text-gray-900">{categories.length}</h3>
              <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">0%</span>
            </div>
          </div>
</Link>
          {/* Card 4 */}
               {/* <Link></Link> */}
          <div className="bg-white p-6 rounded-2xl shadow-xl shadow-gray-100 border hover:shadow-gray-300 border-gray-100">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500">Total Revenue</span>
              <span className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.658c1.171.876 3.07.876 4.242 0 1.172-.877 1.172-2.3 0-3.177C13.536 12.219 12.768 12 12 12c-.768 0-1.536-.219-2.121-.658-1.172-.877-1.172-2.3 0-3.177 1.171-.876 3.07-.876 4.242 0L15 9.5" />
                </svg>
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <h3 className="text-2xl font-bold text-gray-900">$48,250</h3>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+18%</span>
            </div>
          </div>

        </div>

        {/* Recent Activity Table Card */}
        <div className="bg-white shadow-xl shadow-gray-100 rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-semibold text-gray-900">Recent Activity</h3>
            <span className="text-xs text-indigo-600 font-medium hover:underline cursor-pointer">View All</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
              <thead className="bg-gray-50/75 text-gray-700 uppercase text-xs tracking-wider border-b border-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Activity</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Type</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Date</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">New user registered (John Doe)</td>
                  <td className="px-6 py-4">User</td>
                  <td className="px-6 py-4 text-gray-500">Today, 2:45 PM</td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">Completed</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">Updated product Apple MacBook Pro</td>
                  <td className="px-6 py-4">Product</td>
                  <td className="px-6 py-4 text-gray-500">Yesterday, 4:10 PM</td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">Completed</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">Added new banner (Summer Sale)</td>
                  <td className="px-6 py-4">Banner</td>
                  <td className="px-6 py-4 text-gray-500">July 28, 2026</td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">Completed</span>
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