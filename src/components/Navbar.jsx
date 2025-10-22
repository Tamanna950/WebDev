import React from "react";
import { FaShoppingCart, FaSearch } from "react-icons/fa"; // Import icons
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Login", href: "#login" },
  { name: "Category", href: "#category" },
  { name: "Product", href: "#product" },
  { name: "About", href: "#about" },
  { name: "Cart", href: "#cart" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {

    
  return (
    <nav className="bg-gray-900 text-white px-10 py-4 shadow-md w-full fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <a href="home" className="text-3xl font-bold tracking-wide cursor-pointer">SportHub Pro</a>

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          <li>
            <a href="#home" className="hover:text-blue-400 transition duration-300">
              Home
            </a>
          </li>
          <li>
            <a href="#category" className="hover:text-blue-400 transition duration-300">
              Category
            </a>
          </li>
          <li>
            <a href="#product" className="hover:text-blue-400 transition duration-300">
              Product
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-400 transition duration-300">
              About
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-400 transition duration-300">
              Contact
            </a>
          </li>
        </ul>

        {/* Right Side: Search, Cart, Sign In */}
        <div className="flex items-center space-x-4">
          {/* Search */}
         
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="hidden md:block bg-gray-800 placeholder-gray-400 text-white rounded-full pl-10 pr-4 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
         
          

          {/* Cart */}
          <button className="relative">
            <FaShoppingCart className="text-2xl hover:text-blue-400 transition duration-300" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
              3
            </span>
          </button>
           

          {/* Sign In */}
          {/* <button onClick={() => navigate("/cart")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition duration-300">
             <a href="/login">Sign In</a>
          </button> */}
        </div>
      </div>
     
    </nav>
  );
};

export default Navbar;

