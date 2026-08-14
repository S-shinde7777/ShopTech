import React, { useEffect, useState } from "react";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state for inputs
  const [formData, setFormData] = useState({
    id: null,
    productName: "",
    productImage: "",
    CategoriesId: "",
    productPrice: "",
    productDescription: "",
  });

  const API_BASE_URL = "http://localhost:5000/api/products";
  const CATEGORY_BASE_URL = "http://localhost:5000/api/categories";

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${CATEGORY_BASE_URL}/get`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      setCategories(Array.isArray(data?.categories) ? data.categories : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setCategories([]);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/get`, {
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
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  // Handle Add Click
  const handleAddClick = () => {
    setIsEditing(false);
    setFormData({
      id: null,
      productName: "",
      CategoriesId: "",
      productPrice: "",
      productImage: "",
      productDescription: "",
    });
    setIsOpen(true);
  };

  // Handle Edit Click
  const handleEditClick = (products) => {
    setIsEditing(true);
    setFormData({
      id: products._id, // Update this if your API uses 'id' instead of '_id'
      productName: products.productName,
      CategoriesId:products.CategoriesId?._id,
      categoryName: products.CategoriesId?.CategoriesName || "",
      productDescription: products.productDescription,
      productImage: products.productImage,
      productPrice:products.productPrice
    });
    setIsOpen(true);
  };

  const handleSave = async () => {
    if (!formData.productName.trim() || !formData.CategoriesId || !formData.productImage.trim() || !formData.productDescription.trim()) {
      alert("Please fill in all product fields and select a category.");
      return;
    }

    const numericPrice = Number(formData.productPrice);
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      alert("Please enter a valid product price.");
      return;
    }

    const payload = {
      productName: formData.productName,
      CategoriesId: formData.CategoriesId,
      productImage: formData.productImage,
      productDescription: formData.productDescription,
      productPrice: numericPrice,
    };

    try {
      if (isEditing) {
        await fetch(`${API_BASE_URL}/update/${formData.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch(`${API_BASE_URL}/add`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      setIsOpen(false);
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  // Handle Delete Click
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await fetch(`${API_BASE_URL}/delete/${id}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        });
        fetchProducts(); // Refresh list after delete
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Product Management
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage your products,categories, and pricing easily.
            </p>
          </div>
          <button
            onClick={handleAddClick}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
            Add Product
          </button>
        </div>

        {/* Table Card */}
        <div className="bg-white shadow-xl shadow-gray-100 rounded-2xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
              <thead className="bg-gray-50/75 text-gray-700 uppercase text-xs tracking-wider border-b border-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Product Name
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Category
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Image
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 font-semibold text-right"
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products?.length > 0 ? (
                  products?.map((pod) => (
                    <tr
                      key={pod._id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        {pod.productName}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        {pod.CategoriesId?.CategoriesName}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        {pod.productPrice}
                      </td>
                      <td className="px-6 py-4">
                        <img
                          src={pod.productImage}
                          alt={pod.productName}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      </td>
                      <td className="px-6 py-4 text-right space-x-3">
                        <button
                          onClick={() => handleEditClick(pod)}
                          className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(pod._id)}
                          className="text-rose-600 hover:text-rose-900 font-medium transition-colors cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-5 text-gray-500">
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modern Modal / Drawer UI */}
        {isOpen && (
          <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-xs flex justify-center items-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-100 transform transition-all">
              {/* Modal Header */}
              <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-lg font-semibold text-gray-900">
                  {isEditing ? "Edit Product" : "Add New Product"}
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-lg transition-colors cursor-pointer"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Modal Body / Form */}
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Product Name
                  </label>
                  <input
                    type="text"
                    value={formData.productName}
                    onChange={(e) =>
                      setFormData({ ...formData, productName: e.target.value })
                    }
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="e.g. MacBook Pro"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Category
                  </label>
                  <select
                    value={formData.CategoriesId}
                    onChange={(e) =>
                      setFormData({ ...formData, CategoriesId: e.target.value })
                    }
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.CategoriesName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Price
                  </label>
                  <input
                    type="text"
                    value={formData.productPrice}
                    onChange={(e) =>
                      setFormData({ ...formData, productPrice: e.target.value })
                    }
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="e.g. $1299"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Image
                  </label>
                  <input
                    type="text"
                    value={formData.productImage}
                    onChange={(e) =>
                      setFormData({ ...formData, productImage: e.target.value })
                    }
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="e.g. $1299"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Description
                  </label>
                  <input
                    type="text"
                    value={formData.productDescription}
                    onChange={(e) =>
                      setFormData({ ...formData, productDescription: e.target.value })
                    }
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="e.g. $1299"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 px-6 py-4 bg-gray-50/50 border-t border-gray-100">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 shadow-sm transition-all cursor-pointer"
                >
                  {isEditing ? "Update Product" : "Save Product"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;
