import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaWhatsapp, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
     <footer className="footer bg-[#00040a] text-white flex flex-wrap shadow-sm px-20 py-25 justify-between ">
  <nav>
    <h6 className=" text-3xl text-white font-bold mb-5">Need Help?</h6>
    <a className="hover:text-red-500 text-xl flex items-center gap-2"> <FaPhoneAlt className="text-xl"/><span>+880 1234 567 890</span></a>
    <a className=" hover:text-red-500 text-xl flex items-center gap-2"><FaEnvelope className="text-xl" />
  <span>example@gmail.com</span></a>
    <a className="hover:text-red-500 text-xl flex items-center gap-2"><FaMapMarkerAlt className="text-xl" />
  <span>Dhaka, Bangladesh</span></a>
  </nav>
 
  <nav> 
    <h6 className=" text-3xl text-white font-bold mb-5 ">Get in Touch</h6>
     <div className="flex space-x-4 gap-2 flex-wrap ">
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 text-white rounded-full px-3 py-3 hover:bg-blue-700 transition-colors duration-300"
      >
        <FaFacebookF size={24} />
      </a>

      <a
        href="https://twitter.com"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-400 text-white rounded-full px-3 py-3 hover:bg-blue-500 transition-colors duration-300"
      >
        <FaTwitter size={24} />
      </a>

      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-pink-500 text-white rounded-full px-3 py-3 hover:bg-pink-600 transition-colors duration-300"
      >
        <FaInstagram size={24} />
      </a>

      <a
        href="https://youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-red-500 text-white rounded-full px-3 py-3 hover:bg-red-600 transition-colors duration-300"
      >
        <FaYoutube size={24} />
      </a>

      <a
        href="https://wa.me/your-number"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white rounded-full px-3 py-3 hover:bg-green-600 transition-colors duration-300"
      >
        <FaWhatsapp size={24} />
      </a>
    </div>

  </nav>
   <nav>
    <h6 className="text-3xl text-white font-bold mb-5">Company</h6>
    <a className="hover:text-red-500 text-xl">About us</a>
    <a className="hover:text-red-500 text-xl">Contact</a>
    <a className="hover:text-red-500 text-xl">Jobs</a>
    <a className="hover:text-red-500 text-xl">Press kit</a>
  </nav>
 
</footer>
   <aside>
    {/* <p>Copyright © {new Date().getFullYear()} - All right reserved by ACME Industries Ltd</p> */}
  </aside>
    </div>
  );
};

export default Footer;



;