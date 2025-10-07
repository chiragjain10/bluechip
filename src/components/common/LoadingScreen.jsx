import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-20 h-20 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <h3 className="mt-4 text-xl font-semibold text-gray-800">Loading...</h3>
        <p className="text-gray-600 mt-2">Please wait while we prepare your experience</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
