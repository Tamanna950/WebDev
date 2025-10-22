import React from "react";

const categories = [
  {
    name: "Football",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Cricket",
    img: "https://images.unsplash.com/photo-1602007231539-5e04cbdcc187?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Tennis",
    img: "https://images.unsplash.com/photo-1595421519287-9c09c92c9d4a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Gym Equipment",
    img: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Running",
    img: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Basketball",
    img: "https://images.unsplash.com/photo-1504457045604-3a7b5e2bcbfa?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Badminton",
    img: "https://images.unsplash.com/photo-1504457045604-3a7b5e2bcbfa?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Swimming",
    img: "https://images.unsplash.com/photo-1504457045604-3a7b5e2bcbfa?auto=format&fit=crop&w=800&q=80",
  },
];


const Category = () => {
  return (
    <section className="bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
        <p className="text-gray-600 mb-10">
          Explore our wide range of sports gear and equipment across multiple categories.
        </p>

        {/* ✅ Responsive grid */}
        <div id="category" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transform transition duration-300"
            >
              <div
                className="h-56 bg-cover bg-center"
                style={{ backgroundImage: `url(${cat.img})` }}
              ></div>
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">{cat.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
