
import React from 'react';
import SectionHeader from '../../components/SectionHeader';
import ProductCard from '../../components/ProductCard';

// ইমেজগুলো import করো এখানে
import img1 from '../../assets/productimg/imgi_11_imgi_5_1758105914812_3-300x300.webp';
import img2 from '../../assets/productimg/imgi_10_imgi_3_1760949335196_O1CN013sbjZV1rvu88cDs8U-2955835694-0-cib-600x600.webp';
import img3 from '../../assets/productimg/imgi_8_imgi_10_1750750079180_MD-300x300.webp';
import img4 from '../../assets/productimg/imgi_10_imgi_41_1760950586235_222-600x600.webp';
import img5 from '../../assets/productimg/imgi_12_imgi_8_1757683107660_003-600x600.webp';
import img6 from '../../assets/productimg/imgi_8_imgi_8_1756141561356_1-300x300.webp';
import img7 from '../../assets/productimg/imgi_13_imgi_5_1760948215108_O1CN01bK0FmE1t1EQ7qpao8-2215545315841-0-cib-300x300.webp';
import img8 from '../../assets/productimg/imgi_9_imgi_3_1760949249770_Hand-3--300x300.webp';

const BabyItemsSection = () => {
  const products = [
    { id: 1, image: img1, title: "বাচ্চাদের খাবার খাওয়ার সেফটি এপ্রন", priceRange: "500.00 - 600.00" },
    { id: 2, image: img2, title: "বাচ্চাদের প্রিমিয়াম কোয়ালিটির টিফিন বক্স", priceRange: "500.00 - 600.00" },
    { id: 3, image: img3, title: "বাচ্চাদের সেফটির জন্য মাল্টিকালার সেফটি সকেট কভার", priceRange: "1,400.00 - 1,800.00" },
    { id: 4, image: img4, title: "শিশু কোলে নেওয়ার আরামদায়ক মাল্টি-ফাংশনাল স্লিং", priceRange: "500.00 - 600.00" },
    { id: 5, image: img5, title: "শিশুর মাথা সুরক্ষার জন্য বেবি সেফটি হেলমেট", priceRange: "500.00 - 600.00" },
    { id: 6, image: img6, title: "শিশু সেফটি টেবিল কর্নার গার্ড গাম স্টিকার সহ (১০ পিস)", priceRange: "500.00 - 600.00" },
    { id: 7, image: img7, title: "স্কুল ও ভ্রমণের জন্য বাচ্চাদের ওয়াটার কাপ", priceRange: "500.00 - 600.00" },
    { id: 8, image: img8, title: "লক সিস্টেম চাবি সহ বাচ্চাদের অ্যান্টি-লস্ট বেল্ট", priceRange: "500.00 - 600.00" },
  ];

  return (
   <section className="bg-white py-10 px-4 md:px-10 max-w-7xl mx-auto">
      <SectionHeader title="Baby Items" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            category="Baby Items"  
          />
        ))}
      </div>
    </section>
  );
};
  
export default BabyItemsSection;






