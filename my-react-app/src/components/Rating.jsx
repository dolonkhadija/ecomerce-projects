// src/components/common/Rating.jsx
import React from 'react';
import { FaStar } from "react-icons/fa";

const Rating = ({ rating = 5 }) => {
  return (
    <div className="flex gap-1 text-[#ffb400] text-lg py-2">
      {[...Array(5)].map((_, index) => (
        <FaStar
          key={index}
          className={index < rating ? "opacity-100" : "opacity-30"}
        />
      ))}
    </div>
  );
};

export default Rating;
