import React from "react";

const AboutUs = () => {
  return (
    <div id="about" className="bg-gray-100 min-h-screen py-16">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold mb-6">About Us</h1>
        <p className="text-gray-700 text-lg mb-10">
          Welcome to SportHub Pro! We are dedicated to bringing you the best quality sports equipment for every sport you love. Our mission is to make sports accessible, enjoyable, and safe for everyone.
        </p>
      </div>

      {/* Mission & Vision Section */}
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
          <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-700">
            To provide high-quality, reliable sports equipment that inspires athletes of all levels to achieve their best.
          </p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
          <h2 className="text-3xl font-semibold mb-4">Our Vision</h2>
          <p className="text-gray-700">
            To be the most trusted and innovative sports equipment provider, fostering a global community of active and healthy individuals.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-6xl mx-auto px-4 mt-16">
        <h2 className="text-4xl font-bold text-center mb-8">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Team Member 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
            <img
              src="https://via.placeholder.com/300?text=John+Doe"
              alt="John Doe"
              className="w-full h-56 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold">John Doe</h3>
              <p className="text-gray-600">Founder & CEO</p>
            </div>
          </div>
          {/* Team Member 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
            <img
              src="https://via.placeholder.com/300?text=Jane+Smith"
              alt="Jane Smith"
              className="w-full h-56 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold">Jane Smith</h3>
              <p className="text-gray-600">Head of Operations</p>
            </div>
          </div>
          {/* Team Member 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
            <img
              src="https://via.placeholder.com/300?text=Mike+Lee"
              alt="Mike Lee"
              className="w-full h-56 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold">Mike Lee</h3>
              <p className="text-gray-600">Marketing Lead</p>
            </div>
          </div>
          {/* Team Member 4 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
            <img
              src="https://via.placeholder.com/300?text=Sara+Khan"
              alt="Sara Khan"
              className="w-full h-56 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold">Sara Khan</h3>
              <p className="text-gray-600">Product Designer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
