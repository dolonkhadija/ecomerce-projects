
import React, { useState } from 'react';
import { FaUser, FaShoppingCart, FaPhoneAlt, FaBars } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import trolley from '../assets/heroimg/Logo.webp';

function TopHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-base-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">

        {/* TOP BAR */}
        <div className="flex items-center justify-between min-h-[64px]">

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={trolley} alt="Logo" className="h-8 w-auto" />
          </Link>

          {/* Search (hide on small) */}
          <input
            type="text"
            placeholder="Search"
            className="hidden md:block input input-bordered w-48 lg:w-72"
          />

          {/* Desktop Menu */}
          <ul className="hidden lg:flex menu menu-horizontal gap-2 text-base">
            {["home","shop","cart","checkout","myaccount"].map((item) => (
              <li key={item}>
                <NavLink
                  to={`/${item}`}
                  className={({ isActive }) =>
                    isActive
                      ? "text-red-500 font-semibold"
                      : "hover:text-red-500"
                  }
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Icons */}
          <div className="flex items-center gap-4 text-red-500">
            <Link to="/myaccount"><FaUser className="text-xl" /></Link>
            <Link to="/cart"><FaShoppingCart className="text-xl" /></Link>

            {/* Phone (desktop only) */}
            <div className="hidden lg:flex items-center gap-2 text-sm">
              <FaPhoneAlt />
              <span>+880 1234 567 890</span>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden text-xl"
            >
              <FaBars />
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="lg:hidden border-t py-4">
            <ul className="flex flex-col gap-3 text-sm">
              {["home","shop","cart","checkout","myaccount"].map((item) => (
                <li key={item}>
                  <NavLink
                    to={`/${item}`}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      isActive
                        ? "text-red-500 font-semibold"
                        : "hover:text-red-500"
                    }
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Mobile Search */}
            <input
              type="text"
              placeholder="Search"
              className="input input-bordered w-full mt-4"
            />
          </div>
        )}

      </div>
    </header>
  );
}

export default TopHeader;
