import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const Single_page = () => {
  // Get all items from localStorage
  let items = JSON.parse(localStorage.getItem("items")) || [];
  const { id } = useParams();

  // ✅ Fix: Compare as string (in case ids are strings in localStorage)
  let item = items.find((item) => String(item.id) === id);

  const [quantity, setQuantity] = useState(1);

  // Add to cart function
  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existingItemIndex = cart.findIndex((cartItem) => cartItem.id === item.id);

    if (existingItemIndex !== -1) {
      // If already exists, update quantity
      cart[existingItemIndex] = {
        ...cart[existingItemIndex],
        quantity: cart[existingItemIndex].quantity + quantity,
      };
    } else {
      // Otherwise, add new
      cart.push({ ...item, quantity });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${item.name} added to cart!`);
  };

  // If no item found
  if (!item) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold">Item not found</h2>
        <Link
          to="/"
          className="mt-5 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
        >
          Go Back
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mx-5 md:mx-40 my-10" key={item.id}>
        {/* Product Image */}
        <img
          src={item.image}
          alt={item.name}
          className="rounded-lg shadow-lg w-full h-96 object-cover"
        />

        {/* Product Details */}
        <div className="space-y-5">
          <h1 className="text-3xl font-bold">{item.name}</h1>
          <p className="text-xl font-semibold">₹{item.price}</p>
          <p className="text-gray-500">Category: {item.category}</p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-3">
            <label className="font-semibold">Quantity:</label>
            <input
              type="number"
              value={quantity}
              min="1"
              onChange={(e) => {
                let value = Math.max(1, parseInt(e.target.value) || 1);
                setQuantity(value);
              }}
              className="border p-2 w-20 rounded-md"
            />
          </div>

          {/* Summary Box */}
          <div className="border p-4 rounded-lg shadow-md bg-gray-100">
            <h2 className="font-bold text-lg mb-2">Summary</h2>
            <p>Item: {item.name}</p>
            <p>Category: {item.category}</p>
            <p>Price: ₹{item.price}</p>
            <p>Quantity: {quantity}</p>
            <p className="font-bold text-xl text-green-600">
              Total: ₹{item.price * quantity}
            </p>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={addToCart}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Single_page;
