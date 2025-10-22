import React from "react";

const Hero = () => {
  return (
    <section id="home" className="bg-gray-900 text-white h-[100vh] flex items-center justify-center relative overflow-hidden">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1500&q=80')",
        }}
      ></div>

      {/* Hero content */}
      <div className="relative z-10 text-center max-w-3xl px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
          Gear Up for Greatness
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8">
          Discover top-quality sports equipment to elevate your performance —
          whether you’re a beginner or a pro athlete.
        </p>
        <div className="flex justify-center space-x-6">
          <a href="#product">
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold text-white transition duration-300">
            Shop Now
          </button>
          </a>
          <a href="#about">
          <button className="border border-white hover:bg-white hover:text-gray-900 px-6 py-3 rounded-lg font-semibold transition duration-300">
            Learn More
          </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;


