// // src/components/common/ProductCard.jsx
// import React from 'react';
// import Rating from './Rating';

// const ProductCard = ({ product }) => {
//   return (
//     <div className="group cursor-pointer">
//       <div className="bg-gray-50 overflow-hidden rounded-sm mb-3">
//         <img
//           src={product.image}
//           alt={product.title}
//           className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
//         />
//       </div>
//       <div className="space-y-1">
//         <p className="text-[#000] text-[14px] py-1">products</p>
//         <h3 className="text-[#1a1a1a] text-[18px] font-bold leading-snug line-clamp-2 h-15">
//           {product.title}
//         </h3>
//         <Rating rating={product.rating ?? 5} />
//         <div className="flex items-center text-[#1a1a1a] font-bold text-sm">
//           <span>{product.priceRange}</span>
//           <span className="ml-0.5 text-xs font-normal">৳</span>
//         </div>
//         <button className="w-full mt-3 bg-red-600 hover:bg-red-700 text-white py-2 rounded-md font-bold text-sm uppercase tracking-wider transition-all active:scale-95">
//           Order Now
//         </button>
        
//       </div>
//     </div>
//   );
// };

// export default ProductCard;

// src/components/common/ProductCard.jsx
import React from "react";
import Rating from "./Rating";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleOrderNow = () => {
    addToCart(product);      // cart এ add
    navigate("/cart");       // cart page এ পাঠাবে
  };

  return (
    <div className="group cursor-pointer">
      <div className="bg-gray-50 overflow-hidden rounded-sm mb-3">
        <img
          src={product.image}
          alt={product.title}
          className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="space-y-1">
        <p className="text-[#000] text-[14px] py-1">
          {product.category ?? "Products"}
        </p>

        <h3 className="text-[#1a1a1a] text-[18px] font-bold leading-snug line-clamp-2">
          {product.title}
        </h3>

        <Rating rating={product.rating ?? 5} />

        <div className="flex items-center text-[#1a1a1a] font-bold text-sm">
          <span>{product.priceRange}</span>
          <span className="ml-0.5 text-xs font-normal">৳</span>
        </div>

        <button
          onClick={handleOrderNow}
          className="w-full mt-3 bg-red-600 hover:bg-red-700 text-white py-2 rounded-md font-bold text-sm uppercase tracking-wider transition-all active:scale-95"
        >
          Order Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
