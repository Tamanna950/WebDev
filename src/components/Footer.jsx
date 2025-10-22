import React from "react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-200 py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold mb-4">SportHub Pro</h2>
          <p className="text-gray-400">
            Your one-stop destination for high-quality sports equipment. Inspiring athletes of all levels.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-white transition">Home</a>
            </li>
            <li>
              <a href="/category" className="hover:text-white transition">Contact</a>
            </li>
            <li>
              <a href="/products" className="hover:text-white transition">Products</a>
            </li>
            <li>
              <a href="/about" className="hover:text-white transition">About Us</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white transition">Contact</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-bold mb-4">Contact</h2>
          <p className="text-gray-400">123 Sport Street, Mumbai, India</p>
          <p className="text-gray-400">Email: info@sporthubpro.com</p>
          <p className="text-gray-400">Phone: +91 98765 43210</p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-white transition">Facebook</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500">
        &copy; {new Date().getFullYear()} SportHub Pro. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
