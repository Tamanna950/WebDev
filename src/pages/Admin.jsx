import React, { useState } from "react";
import Navbar from "../components/Navbar";

// Start with some initial products. In a real app, this would come from a database.
const initialProducts = [
  { id: 1, name: "Football", price: 25, image: "https://via.placeholder.com/200?text=Football" },
  { id: 2, name: "Basketball", price: 30, image: "https://via.placeholder.com/200?text=Basketball" },
  { id: 3, name: "Tennis Racket", price: 50, image: "https://via.placeholder.com/200?text=Tennis+Racket" },
];

const Admin = () => {
  const [products, setProducts] = useState(initialProducts);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", image: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct({ ...newProduct, [name]: value });
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) {
      alert("Please fill in all fields.");
      return;
    }
    const productToAdd = { ...newProduct, id: Date.now(), price: parseFloat(newProduct.price) };
    setProducts([...products, productToAdd]);
    setNewProduct({ name: "", price: "", image: "" }); // Reset form
  };

  const handleDeleteProduct = (productId) => {
    setProducts(products.filter(p => p.id !== productId));
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 p-6 pt-24">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-10">Admin Dashboard</h1>

          {/* Add New Product Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg mb-10">
            <h2 className="text-2xl font-semibold mb-6">Add New Product</h2>
            <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <input
                type="text"
                name="name"
                value={newProduct.name}
                onChange={handleInputChange}
                placeholder="Product Name"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                name="price"
                value={newProduct.price}
                onChange={handleInputChange}
                placeholder="Price"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                name="image"
                value={newProduct.image}
                onChange={handleInputChange}
                placeholder="Image URL"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="submit"
                className="md:col-span-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition duration-300"
              >
                Add Product
              </button>
            </form>
          </div>

          {/* Product List */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">Existing Products</h2>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-3">Name</th>
                  <th className="py-3">Price</th>
                  <th className="py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-gray-100">
                    <td className="py-3">{product.name}</td>
                    <td className="py-3">${product.price}</td>
                    <td className="py-3">
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Admin;