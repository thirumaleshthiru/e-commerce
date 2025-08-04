import React from 'react';

const ProductCard = ({ product, onDescriptionClick }) => {
  return (
    <div className="border border-black bg-white hover:bg-gray-50 transition-colors group">
      

      <div className="p-4">
        <h3 className="font-bold text-black text-lg mb-2 group-hover:underline">
          {product.title}
        </h3>

        <p
          className="text-black text-sm mb-3 line-clamp-2 cursor-pointer"
          onClick={onDescriptionClick}
        >
          {product.description}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-black font-bold text-xl">
            ₹{product.price}
          </span>
        </div>

        <button className="w-full mt-4 py-2 px-4 bg-black text-white hover:bg-gray-800 transition-colors font-medium" onClick={onDescriptionClick}>
          VIEW DETAILS
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
