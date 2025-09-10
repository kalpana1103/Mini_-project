import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";   // ✅ Import Link

const Home = () => {
  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-700">
      <Navbar />

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center p-6">
        <Link to="/menu">   {/* ✅ Clickable hero image */}
          <img
            src="https://static.wixstatic.com/media/88aac0_9d2ab685f6b141b7b2af2c4387c57044~mv2.png"
            alt="Delicious Food Banner"
            className="w-full md:w-1/2 h-auto rounded-lg shadow-md cursor-pointer hover:scale-105 transition"
          />
        </Link>

        <p className="text-lg md:text-2xl italic mt-6 md:mt-0 md:ml-10 leading-relaxed">
          Are you a food lover looking to add some flavor to your social media
          posts or bring a delicious touch to your culinary creations? Explore
          our collection of 100+ unique food quotes and captions, perfect for
          celebrating the joy of eating, cooking, and savoring every bite.
        </p>
      </div>

      {/* Section 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        <Link to="/menu">
          <img
            src="https://static.wixstatic.com/media/88aac0_a93631ed2bec45d680bf7b5216e9768a~mv2.png"
            alt="Tasty Food Dish with spices"
            className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:scale-105 transition"
          />
        </Link>
        <Link to="/menu">
          <img
            src="https://static.wixstatic.com/media/88aac0_dd98fcf781754205b38ce8384c769240~mv2.png"
            alt="Delicious curry served hot"
            className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:scale-105 transition"
          />
        </Link>
      </div>

      {/* Section 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        <Link to="/menu">
          <img
            src="https://static.wixstatic.com/media/75059a_411095520cfd478fb9aaf424853f6429~mv2.jpeg"
            alt="Chef preparing food in the kitchen"
            className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:scale-105 transition"
          />
        </Link>
        <Link to="/menu">
          <img
            src="https://marketplace.canva.com/EAFFZho5LvI/1/0/800w/canva-colorful-illustration-healthy-food-planner-presentation-avLyzaRKas8.jpg"
            alt="Healthy Food Planner Illustration"
            className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:scale-105 transition"
          />
        </Link>
      </div>

      {/* Section 4 */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9 ml-60   p-6">
        <Link to="/menu">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.Be9B0Hl54yOqB1sNHrsAFgHaER?pid=Api&P=0&h=180"
            alt="Grilled meat served with salad"
            className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:scale-105 transition"
          />
        </Link>
        <Link to="/menu">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.zNveBr_KtJ80r3vCNo1kSgHaEK?pid=Api&P=0&h=180"
            alt="Pasta with tomato sauce"
            className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:scale-105 transition"
          />
        </Link>
        <Link to="/menu">
          <img
            src="https://tse3.mm.bing.net/th/id/OIP.cTu5pdL0RSYu9oQK0Hx4RQHaEK?pid=Api&P=0&h=180"
            alt="Fried rice with vegetables"
            className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:scale-105 transition"
          />
        </Link>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
