import React from "react";

const ProductCard = ({ product, onAddToCart }) => (
  <div className="bg-white shadow rounded-lg p-4 flex flex-col items-center border-4 border-blue-200">
    <img
      src={product.image}
      alt={product.title}
      className="h-40 object-contain mb-4"
    />
    <h3 className="text-sm font-semibold text-center mb-2 line-clamp-2">
      {product.title}
    </h3>
    <p className="text-lg font-bold mb-3">${product.price}</p>
    <button
      onClick={() => onAddToCart(product)}
      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
    >
      Add to Cart
    </button>
  </div>
);

export default ProductCard;