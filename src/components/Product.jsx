import React from "react";

const products = [
  {
    id: 1,
    name: "Football",
    price: "$25",
    image: "https://via.placeholder.com/200?text=Football",
  },
  {
    id: 2,
    name: "Basketball",
    price: "$30",
    image: "https://via.placeholder.com/200?text=Basketball",
  },
  {
    id: 3,
    name: "Tennis Racket",
    price: "$50",
    image: "https://via.placeholder.com/200?text=Tennis+Racket",
  },
  {
    id: 4,
    name: "Running Shoes",
    price: "$80",
    image: "https://via.placeholder.com/200?text=Running+Shoes",
  },
  {
    id: 5,
    name: "Yoga Mat",
    price: "$20",
    image: "https://via.placeholder.com/200?text=Yoga+Mat",
  },
  {
    id: 6,
    name: "Cricket Bat",
    price: "$60",
    image: "https://via.placeholder.com/200?text=Cricket+Bat",
  },
];

const Products = () => {
  return (
    <div id="product" className="bg-gray-100 min-h-screen py-10">
      <h1 className="text-4xl font-bold text-center mb-10">Our Products</h1>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold">{product.name}</h2>
              <p className="text-gray-700 mt-2">{product.price}</p>
              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;

