import React from 'react';
import { useNavigate } from 'react-router-dom';

function NoPage() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <h1 className="text-5xl font-bold text-black mb-4">404</h1>
      <p className="text-lg text-black mb-6">Page Not Found</p>
      <button
        onClick={handleGoHome}
        className="bg-black text-white px-6 py-2 hover:bg-gray-800 transition-colors"
      >
        Go to Home
      </button>
    </div>
  );
}

export default NoPage;
