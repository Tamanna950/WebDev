import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />
      <div id="cart" className="min-h-screen bg-gray-50 p-6 pt-24">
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
                  <th className="py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-100">
                    <td className="py-3">{item.name}</td>
                    <td className="py-3">₹{item.price}</td>
                    <td className="py-3">
                      <div className="flex items-center">
                        <button onClick={() => decreaseQuantity(item.id)} className="px-2 py-1 bg-gray-200 rounded">-</button>
                        <span className="px-4">{item.quantity}</span>
                        <button onClick={() => increaseQuantity(item.id)} className="px-2 py-1 bg-gray-200 rounded">+</button>
                      </div>
                    </td>
                    <td className="py-3">₹{item.price * item.quantity}</td>
                    <td className="py-3">
                      <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-between items-center mt-6">
              <h2 className="text-xl font-bold">Total: ₹{total.toFixed(2)}</h2>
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