// src/pages/NotFound.jsx

import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router"; // React Router Dom use kora uchit

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center px-6 py-12">
      {/* Page Title */}
      <Helmet>
        <title>ToyTopia | 404 Not Found</title>
      </Helmet>

      {/* Image */}
      <div className="mb-8">
        <img
          src="https://uxwing.com/wp-content/themes/uxwing/download/signs-and-symbols/error-icon.png" // Public folder theke image
          alt="Page Not Found - Lost Toy"
          className="h-50 w-50 object-cover shadow-xl animate-pulse"
        />
      </div>

      {/* Error Code */}
      <h1 className="text-5xl md:text-7xl font-extrabold text-red-500 mb-4">404</h1>

      {/* Main Message */}
      <p className="text-xl md:text-2xl font-semibold text-gray-700 mb-4">
        Oops! Page Not Found.
      </p>

      {/* Description */}
      <p className="text-gray-500 mb-8 max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>

      {/* Go Home Button */}
      <Link
        to="/"
        className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-105 duration-300"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
