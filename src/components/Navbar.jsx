import React from "react";
import mainLogo from "../assets/mainLogo.png";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";


import { scrollToSection } from '../utils/scrollUtils';

const Navbar = () => {
  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
  };

  return (
    <header className="max-w-screen-lg mx-auto px-4 py-6">
      <nav className="flex justify-between items-center">
        {/* Logo */}
        <div>
          <button onClick={() => handleNavClick('home')}>
            <img className="" src={mainLogo} alt="" />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex">
          <ul className="flex gap-8 text-md">
            <li>
              <button onClick={() => handleNavClick('home')}>
                <span className="text-purple-500">#</span>
                <span className="text-gray-400 hover:text-gray-200">home</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('about')}>
                <span className="text-purple-500">#</span>
                <span className="text-gray-400 hover:text-gray-200">about</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('projects')}>
                <span className="text-purple-500">#</span>
                <span className="text-gray-400 hover:text-gray-200">projects</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('contact')}>
                <span className="text-purple-500">#</span>
                <span className="text-gray-400 hover:text-gray-200">contact</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
