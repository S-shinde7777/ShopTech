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
            // 1. Axios directly formData accept kar lega aur headers khud set kar dega
            const { data } = await axios.post("http://localhost:5000/api/admin/login", formData);

            // 2. Response ko directly 'data' se access kar liya (Destructuring)
            if (data.success) {
                if (data.token) localStorage.setItem("adminToken", data.token);
                if (data.admin) localStorage.setItem("admin", JSON.stringify(data.admin));
                
                navigate("/");
            } else {
                setError(data.message || "Login failed");
            }
        } catch (error) {
            // 3. Error handle karna
            setError(error.response?.data?.message || "Something went wrong. Please try again.");
        } finally {
            // 4. Loading state reset karna
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl shadow-gray-100 border border-gray-100 p-8">

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                        Admin Portal
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Please enter your credentials to sign in.
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Email */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                            Email Address
                        </label>

                        <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    email: e.target.value,
                                })
                            }
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                            placeholder="admin@example.com"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                            Password
                        </label>

                        <input
                            type="password"
                            required
                            value={formData.password}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    password: e.target.value,
                                })
                            }
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                            placeholder="••••••••"
                        />
                    </div>

                    {/* Remember + Forgot */}
                    <div className="flex items-center justify-between text-sm">

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            />

                            <span className="text-gray-600">
                                Remember me
                            </span>
                        </label>

                        <a
                            href="#"
                            className="text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
                        >
                            Forgot password?
                        </a>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 ${
                            loading
                                ? "opacity-70 cursor-not-allowed"
                                : "cursor-pointer"
                        }`}
                    >
                        {loading ? "Signing In..." : "Sign In to Dashboard"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;