
import React from 'react';
import SectionHeader from '../../components/SectionHeader';
import ProductCard from '../../components/ProductCard';

import img9 from '../../assets/toolsimg/imgi_9_imgi_12_1759681566160_A-600x600.webp';
import img10 from '../../assets/toolsimg/imgi_6_imgi_11_1759697616859_O1CN01yVL2pz2EK6guuqH0k-2208386248725-0-cib-300x300.webp';
import img11 from '../../assets/toolsimg/imgi_7_imgi_2_1750795975180_QR-300x300.webp';
import img12 from '../../assets/toolsimg/imgi_17_imgi_18_1750764379585_Image-300x300.webp';
import img13 from '../../assets/toolsimg/imgi_18_imgi_13_1759680943108_1-300x300.webp';
import img14 from '../../assets/toolsimg/imgi_11_imgi_4_1759666367322_O1CN01bBqmiY1xjtW6SkBYq-942316480-0-cib-600x600.webp';
import img15 from '../../assets/toolsimg/imgi_12_imgi_5_1750796271784_71Yt6147VSL-600x600.webp';
import img16 from '../../assets/toolsimg/imgi_14_imgi_4_1758128155239_wall-rollar--600x600.webp';

const ToolsMoreSection = () => {
  const products = [
    { id: 9, image: img9, title: "বাচ্চাদের খাবার খাওয়ার সেফটি এপ্রন", priceRange: "500.00 - 600.00" },
    { id: 10, image: img10, title: "বাচ্চাদের প্রিমিয়াম কোয়ালিটির টিফিন বক্স", priceRange: "500.00 - 600.00" },
    { id: 11, image: img11, title: "বাচ্চাদের সেফটির জন্য মাল্টিকালার সেফটি সকেট কভার", priceRange: "1,400.00 - 1,800.00" },
    { id: 12, image: img12, title: "শিশু কোলে নেওয়ার আরামদায়ক মাল্টি-ফাংশনাল স্লিং", priceRange: "500.00 - 600.00" },
    { id: 13, image: img13, title: "শিশুর মাথা সুরক্ষার জন্য বেবি সেফটি হেলমেট", priceRange: "500.00 - 600.00" },
    { id: 14, image: img14, title: " শিশু সেফটি টেবিল কর্নার গার্ড গাম স্টিকার সহ (১০ পিস)", priceRange: "500.00 - 600.00" },
    { id: 15, image: img15, title: " স্কুল ও ভ্রমণের জন্য বাচ্চাদের ওয়াটার কাপ", priceRange: "500.00 - 600.00" },
    { id: 16, image: img16, title: "লক সিস্টেম চাবি সহ বাচ্চাদের অ্যান্টি-লস্ট বেল্ট", priceRange: "500.00 - 600.00" },
  ];

  return (
    <section className="bg-white py-10 px-4 md:px-10 max-w-7xl mx-auto">
      <SectionHeader title="Tools & More" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            category="Tools & More" 
          />
        ))}
      </div>
    </section>
  );
};

export default ToolsMoreSection;
