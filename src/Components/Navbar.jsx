import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = ( ) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="flex justify-between items-center p-4 bg-gray-300">
      {/* Logo */}
      <div className="text-3xl font-bold">
        <Link to="/">#Foodzone</Link>
      </div>

      {/* Desktop Menu */}
      <nav className="hidden md:flex">
        <ul className="flex gap-8 text-xl italic">
          <Link to="/home"><li>Home</li></Link>
          <Link to="/menu"><li>Menu</li></Link>
          <Link to="/aboutus"><li>About Us</li></Link>
          <Link to="/contactus"><li>Contact Us</li></Link>
          <Link to="/cart"><li>Cart</li></Link>
          <Link to="/your-order"><li>Your Order</li></Link>
        </ul>
      </nav>

     
      {/* Hamburger Menu Button (Mobile Only) */}
      <button
        className="md:hidden text-3xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✖" : "☰"}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="absolute top-16 left-0 w-full bg-gray-100 dark:bg-gray-00 p-6 shadow-md md:hidden">
          <ul className="flex flex-col gap-6 text-xl italic">
            <Link to="/home" onClick={() => setMenuOpen(false)}><li>Home</li></Link>
            <Link to="/menu" onClick={() => setMenuOpen(false)}><li>Menu</li></Link>
            <Link to="/aboutus" onClick={() => setMenuOpen(false)}><li>About Us</li></Link>
            <Link to="/contactus" onClick={() => setMenuOpen(false)}><li>Contact Us</li></Link>
            <Link to="/cart" onClick={() => setMenuOpen(false)}><li>Cart</li></Link>
            <Link to="/your-order" onClick={() => setMenuOpen(false)}><li>Your Order</li></Link>
            
          
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
