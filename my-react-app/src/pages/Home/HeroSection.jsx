import React from 'react';
import heroimg from '../../assets/heroimg/imgi_39_imgi_2_1761572758250_Web-Hero-1--scaled.jpg';

function HeroSection() {
  return (
    <div
      className="
        hero
        bg-[#f5f5f5]
        min-h-[55vh]
        sm:min-h-[60vh]
        md:min-h-[80vh]
        lg:min-h-screen
        bg-no-repeat
        bg-center
        bg-contain
        md:bg-contain
        lg:bg-contain
      "
      style={{
        backgroundImage: `url(${heroimg})`,
      }}
    >
    </div>
  );
}

export default HeroSection;





