
import React, { useState } from 'react';

function MainMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="navbar bg-[#f5f5f5] shadow-sm px-5 py-5 mx-auto">
      {/* Mobile dropdown button */}
      <div className="dropdown relative lg:hidden">
        <button
          onClick={() => setOpen(!open)}
          className="btn btn-ghost"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
          </svg>
        </button>

        {open && (
          <ul
            id="mobile-menu"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow absolute left-0 top-full"
          >
            <li><a href="#">Item 1</a></li>
            <li>
              <a href="#">Parent</a>
              <ul className="p-2 bg-base-100 rounded-box w-40 z-50">
                <li><a href="#">Submenu 1</a></li>
                <li><a href="#">Submenu 2</a></li>
              </ul>
            </li>
            <li><a href="#">Item 3</a></li>
          </ul>
        )}
      </div>

      {/* Desktop horizontal menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><a href="#">Item 1</a></li>
          <li>
            <details>
              <summary>Parent</summary>
              <ul className="p-2 bg-base-100 rounded-box w-40 z-50">
                <li><a href="#">Submenu 1</a></li>
                <li><a href="#">Submenu 2</a></li>
              </ul>
            </details>
          </li>
          <li><a href="#">Item 3</a></li>
        </ul>
      </div>
    </div>

  );
}

export default MainMenu;
