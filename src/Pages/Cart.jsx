import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const updateQuantity = (id, newQty) => {
    let updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: newQty } : item
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    let updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    if (window.confirm("Are you sure you want to place the order?")) {
      localStorage.setItem("order", JSON.stringify(cart));
      localStorage.removeItem("cart");
      setCart([]);
      navigate("/your-order");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="mx-4 md:mx-20 lg:mx-40 my-10">
        <h1 className="text-2xl font-bold mb-5 text-center md:text-left">
          Your Cart
        </h1>

        {/* Responsive wrapper for table */}
        <div className="overflow-x-auto">
          <table className="w-full border min-w-[600px]">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 md:p-3 border">Image</th>
                <th className="p-2 md:p-3 border">Name</th>
                <th className="p-2 md:p-3 border">Price</th>
                <th className="p-2 md:p-3 border">Quantity</th>
                <th className="p-2 md:p-3 border">Total</th>
                <th className="p-2 md:p-3 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} className="text-sm md:text-base">
                  <td className="border p-2 md:p-3 text-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded mx-auto"
                    />
                  </td>
                  <td className="border p-2 md:p-3">{item.name}</td>
                  <td className="border p-2 md:p-3">₹{item.price}</td>
                  <td className="border p-2 md:p-3">
                    <input
                      type="number"
                      value={item.quantity}
                      min="1"
                      onChange={(e) =>
                        updateQuantity(item.id, parseInt(e.target.value))
                      }
                      className="border p-1 w-14 text-center"
                    />
                  </td>
                  <td className="border p-2 md:p-3 font-semibold">
                    ₹{item.price * item.quantity}
                  </td>
                  <td className="border p-2 md:p-3 text-center">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="bg-red-500 text-white px-2 md:px-3 py-1 rounded hover:bg-red-700 text-sm md:text-base"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Total & Button */}
        <div className="text-center md:text-right mt-5 text-lg md:text-xl font-bold">
          Grand Total: ₹{getTotal()}
        </div>

        <div className="text-center md:text-right mt-5">
          <button
            onClick={placeOrder}
            className="bg-green-600 text-white px-4 md:px-6 py-2 rounded hover:bg-green-800 text-sm md:text-base"
          >
            ✅ Place Order
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
4
