import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


function Cart() {
  // Example dummy data — replace with your actual cart state later
  const cartItems = [
    { id: 1, name: "Football", price: 499, quantity: 1 },
    { id: 2, name: "Cricket Bat", price: 1299, quantity: 2 },
  ];

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />
      <div id="cart"className="min-h-screen bg-gray-50 p-6">
        <h1 className="text-3xl font-semibold mb-6 text-center">Your Cart</h1>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-3">Product</th>
                  <th className="py-3">Price</th>
                  <th className="py-3">Quantity</th>
                  <th className="py-3">Total</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-100">
                    <td className="py-3">{item.name}</td>
                    <td className="py-3">₹{item.price}</td>
                    <td className="py-3">{item.quantity}</td>
                    <td className="py-3">₹{item.price * item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-between items-center mt-6">
              <h2 className="text-xl font-bold">Total: ₹{total}</h2>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Cart;
