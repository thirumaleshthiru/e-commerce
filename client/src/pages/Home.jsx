import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <h1 className="text-4xl font-bold text-black mb-4">Welcome to Our Store</h1>
      <p className="text-black text-lg mb-6">Shop quality products easily</p>
      <Link
        to="/products"
        className="bg-black text-white px-6 py-2 hover:bg-gray-800 transition-colors"
      >
        Browse Products
      </Link>
    </div>
  );
}

export default Home;
