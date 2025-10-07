import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center text-center p-6">
      <div>
        <h1 className="text-6xl font-bold">404</h1>
        <p className="text-gray-600 mt-2">The page you are looking for does not exist.</p>
        <Link to="/" className="inline-block mt-6 bg-primary-600 text-white px-6 py-3 rounded-lg">Go Home</Link>
      </div>
    </div>
  );
};

export default NotFound;
