import React from "react";

function ProductCard({ product }) {
  // 👆 yahan 'product' prop aayega App.jsx se

  const { title, description, price, image } = product; // destructuring

  return (
    <div className="bg-white shadow-lg rounded-lg  flex justify-around flex-col items-center items-center hover:scale-105 transition-transform duration-300">
      <img
        src={image}
        alt={title}
        className="h-40 w-40 object-contain mb-4"
      />
      <h1 className="text-lg font-semibold text-center mb-2">{title}</h1>
      <p className="text-gray-600 text-sm text-center mb-2">{description.slice(0, 80)}...</p>
      <p className="text-blue-700 font-bold text-lg mb-2">${price}</p>
      <button className="bg-blue-600 text-white px-4 mb-3 rounded-lg hover:bg-blue-700">
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
