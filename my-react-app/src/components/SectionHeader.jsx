// src/components/common/SectionHeader.jsx
import React from 'react';


const SectionHeader = ({ title }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <a href="http://localhost:5173/shop" className="bg-[#f04e23] hover:bg-orange-700 text-white px-6 py-2 rounded text-sm font-semibold transition-colors">
        See All
      </a>
    </div>
  );
};

export default SectionHeader;


