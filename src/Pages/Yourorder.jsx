import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const YourOrder = () => {
  const [order, setOrder] = useState([]);

  useEffect(() => {
    const storedOrder = JSON.parse(localStorage.getItem("order")) || [];
    setOrder(storedOrder);
  }, []);

  // ✅ Calculate Grand Total
  const grandTotal = order.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // ✅ Clear Orders
  const clearOrders = () => {
    localStorage.removeItem("order"); // remove from storage
    setOrder([]); // update state
  };

  if (order.length === 0) {
    return (
      <div>
        <Navbar />
        <h2 className="text-center mt-10 text-lg md:text-xl">
          No recent orders found 🛍️
        </h2>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="mx-4 md:mx-20 lg:mx-40 my-10">
        <h1 className="text-xl md:text-2xl font-bold mb-5 text-center md:text-left">
          Your Orders
        </h1>

        <ul className="space-y-4">
          {order.map((item) => (
            <li
              key={item.id}
              className="flex flex-col md:flex-row justify-between items-center md:items-start border p-4 md:p-5 rounded shadow-sm"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4 w-full md:w-auto">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <p className="font-semibold text-base md:text-lg">{item.name}</p>
                  <p className="text-sm md:text-base text-gray-600">
                    Quantity: {item.quantity}
                  </p>
                </div>
              </div>

              {/* Price */}
              <p className="font-bold text-base md:text-lg mt-3 md:mt-0">
                ₹{item.price * item.quantity}
              </p>
            </li>
          ))}
        </ul>

        {/* ✅ Grand Total + Clear Button */}
        <div className="mt-6 p-4 border-t flex justify-between items-center">
          <h2 className="text-lg md:text-xl font-bold">
            Grand Total: ₹{grandTotal}
          </h2>
          <button
            onClick={clearOrders}
            className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-800"
          >
            Clear Orders
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default YourOrder;
