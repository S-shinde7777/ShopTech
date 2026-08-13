import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center bg-white rounded-2xl shadow-xl shadow-gray-100 border border-gray-100 p-8 sm:p-12">
        
        {/* Error Code */}
        <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl text-2xl font-bold mb-6">
          404
        </div>

        {/* Heading & Description */}
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Page Not Found</h1>
        <p className="text-sm text-gray-500 mt-2 mb-8">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        {/* Action Button */}
        <Link
          to="/"
          className="inline-block w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-xl shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 text-center"
        >
          Back to Dashboard
        </Link>

      </div>
    </div>
  );
};

export default NotFound;