import React, { useState, useEffect } from "react";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cartCount } = useCart();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="bg-gray-900 text-white px-10 py-4 shadow-md w-full fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold tracking-wide cursor-pointer">SportHub Pro</Link>

        {/* Navigation Links - Centered */}
        <ul className="hidden md:flex flex-1 justify-center space-x-8 text-lg font-medium">
          <li><Link to="/" className="hover:text-blue-400 transition duration-300">Home</Link></li>
          <li><a href="#category" className="hover:text-blue-400 transition duration-300">Category</a></li>
          <li><a href="#product" className="hover:text-blue-400 transition duration-300">Product</a></li>
          <li><a href="#about" className="hover:text-blue-400 transition duration-300">About</a></li>
          <li><a href="#contact" className="hover:text-blue-400 transition duration-300">Contact</a></li>
        </ul>

        {/* --- FINAL FIX: Use 'ml-auto' to force this group to the right --- */}
        <div className="flex items-center space-x-6 ml-auto">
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
          <Link to="/cart">
            <button className="relative">
              <FaShoppingCart className="text-2xl hover:text-blue-400 transition duration-300" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </Link>
          
          {/* Admin Button (only if admin) */}
          {user && user.role === 'admin' && (
            <Link to="/admin">
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition duration-300">
                Admin
              </button>
            </Link>
          )}
          
          {/* Login or Logout/Email */}
          {user ? (
            <>
              <span className="text-gray-300 hidden sm:block">{user.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition duration-300"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition duration-300">
                Login
              </button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;