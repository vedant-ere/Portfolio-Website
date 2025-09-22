import React from "react";
import mainLogo from "../assets/mainLogo.png";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [spinClass, setSpinClass] = useState("animate-spin")
  useEffect(()=>{
    const timeout = setTimeout(() => setSpinClass(""), 1000)
    return () => clearTimeout(timeout)
  })

  return (
    <header className="max-w-screen-lg mx-auto px-4 py-6">
      <nav className="flex justify-between items-center ">
        {/* Logo */}
        <div>
          <Link to="/">
            <img className="" src={mainLogo} alt="" />
          </Link>
        </div>

        {/* nav-bar list  */}

        <div className="flex">
  <ul className="flex gap-8 text-md">
    <li>
      <Link to="/">
        <span className="text-purple-500">#</span>
        <span className="text-gray-400  hover:text-gray-200">home</span>
      </Link>
    </li>
    <li>
      <Link to="/about">
        <span className="text-purple-500">#</span>
        <span className="text-gray-400 hover:text-gray-200">about</span>
      </Link>
    </li>
    <li>
      <Link to="/projects">
        <span className="text-purple-500">#</span>
        <span className="text-gray-400 hover:text-gray-200">projects</span>
      </Link>
    </li>
    <li>
      <Link to="/skills">
        <span className="text-purple-500">#</span>
        <span className="text-gray-400 hover:text-gray-200">skills</span>
      </Link>
    </li>
  </ul>
</div>

      </nav>
    </header>
  );
};

export default Navbar;
