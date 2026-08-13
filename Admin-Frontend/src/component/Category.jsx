import React, { useState, useEffect } from 'react';

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form input state (Added 'id' for update/delete logic)
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    description: '',
    image: '' // Changing to string to accept URL based on your cURL
  });

  const API_BASE_URL = 'http://localhost:5000/api/categories';

 

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/get`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      
      // Yahan data.categories use karenge kyunki array 'categories' key ke andar hai
      if (data.categories) {
        setCategories(data.categories);
      } else {
        setCategories([]); // Fallback agar data na aaye
      }
      
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle Add Click (Open Modal)
  const handleAddClick = () => {
    setIsEditing(false);
    setFormData({ id: null, name: '', description: '', image: '' });
    setIsOpen(true);
  };

  // Handle Edit Click (Open Modal with data)
  const handleEditClick = (category) => {
    setIsEditing(true);
    setFormData({
      id: category._id, // Update this if your API uses 'id' instead of '_id'
      name: category.CategoriesName,
      description: category.Description,
      image: category.CategoriesImage
    });
    setIsOpen(true);
  };

  // 2 & 3. Handle Save (ADD & UPDATE)
  const handleSave = async () => {
    const payload = {
      CategoriesName: formData.name,
      CategoriesImage: formData.image,
      Description: formData.description
    };

    try {
      if (isEditing) {
        // UPDATE API
        await fetch(`${API_BASE_URL}/update/${formData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        // ADD API (Using POST as standard for creating resources)
        await fetch(`${API_BASE_URL}/add`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }
      setIsOpen(false);
      fetchCategories(); // Refresh list after save
    } catch (error) {
      console.error("Error saving category:", error);
    }
  };

  // 4. Handle Delete (DELETE)
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await fetch(`${API_BASE_URL}/delete/${id}`, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' }
        });
        fetchCategories(); // Refresh list after delete
      } catch (error) {
        console.error("Error deleting category:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Category Management</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your categories, descriptions, and images easily.</p>
          </div>
          <button
            onClick={handleAddClick}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add Category
          </button>
        </div>

        {/* Table Card */}
        <div className="bg-white shadow-xl shadow-gray-100 rounded-2xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
              <thead className="bg-gray-50/75 text-gray-700 uppercase text-xs tracking-wider border-b border-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Image</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Category Name</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Description</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {categories?.length > 0 ? (
                  categories?.map((cat) => (
                    <tr key={cat._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <img src={cat.CategoriesImage} alt={cat.CategoriesName} className="w-12 h-12 rounded-lg object-cover" />
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{cat.CategoriesName}</td>
                      <td className="px-6 py-4">
                        <span className="inline-block max-w-xs truncate" title={cat.Description}>
                          {cat.Description}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-3">
                        <button 
                          onClick={() => handleEditClick(cat)}
                          className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(cat._id)}
                          className="text-rose-600 hover:text-rose-900 font-medium transition-colors cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-6 text-gray-500">No categories found.</td>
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
                  {isEditing ? 'Edit Category' : 'Add New Category'}
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-lg transition-colors cursor-pointer"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Modal Body / Form */}
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Category Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="e.g. Mobile"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Image URL</label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Description</label>
                  <textarea
                    rows="3"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="Enter description..."
                  ></textarea>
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
                  {isEditing ? 'Update Category' : 'Save Category'}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Category;