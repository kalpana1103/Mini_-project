import React from "react";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { CiYoutube } from "react-icons/ci";

const Footer = () => {
  return (
    <footer className="bg-slate-400 py-8">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Section */}
        <div className="text-center md:text-left mb-6 md:mb-0">
          <h2 className="text-2xl font-semibold">Hyderabad, Telangana</h2>
          <p className="mt-2 text-lg">📞 Contact: 9876543210</p>
          <p className="text-lg">📧 Email: kalpanasalla99@gmail.com</p>
        </div>

        {/* Right Section */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Follow Us</h2>
          <div className="flex justify-center space-x-6 text-gray-700 hover:text-blue-600">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaXTwitter size={40} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebookSquare size={40} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <CiYoutube size={40} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-6 border-t border-gray-400 pt-4 text-center text-sm text-gray-900">
        © {new Date().getFullYear()} Food Ordering Website | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
