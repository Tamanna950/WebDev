import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const products = [
  { id: 1, name: "Football", price: 25, image: "/images/football.jpg", description: "Durable football for all weather play." },
  { id: 2, name: "Basketball", price: 30, image: "/images/basketball.jpg", description: "Indoor/outdoor basketball with great grip." },
  { id: 3, name: "Tennis Racket", price: 50, image: "/images/tennis.jpg", description: "Lightweight racket perfect for beginners." },
  { id: 4, name: "Running Shoes", price: 60, image: "/images/shoes.jpg", description: "Lightweight, breathable running shoes." },
  { id: 5, name: "Yoga Mat", price: 20, image: "/images/yoga.jpg", description: "Non-slip mat for all types of yoga practice." },
  { id: 6, name: "Cricket Bat", price: 70, image: "/images/bat.jpg", description: "High-quality bat for powerful shots." },
];

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl font-semibold text-gray-600">
          Product not found
        </h2>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-3xl">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover rounded-xl mb-4"
        />
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
        <p className="text-gray-600 mb-2">{product.description}</p>
        <p className="text-xl font-semibold text-blue-600 mb-4">${product.price}</p>
        <div className="flex gap-4">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Add to Cart
          </button>
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
