import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <>
      <nav className="bg-black text-white">
  <div className="container mx-auto px-4 py-4 flex justify-between items-center">
    {/* Logo Section */}
    <div className="flex items-center">
      
      <span className="ml-2 text-2xl font-bold">LOGO</span> {/* Optional: Company name next to the logo */}
    </div>

    {/* Centered Options */}
    <div className="flex-1 flex justify-center space-x-8">
      <Link to="/" className="text-lg hover:text-gray-400">Home</Link>
      <Link to="/about" className="text-lg hover:text-gray-400">About</Link>
      <Link to="/services" className="text-lg hover:text-gray-400">Services</Link>
      <Link to="/service-detail" className="text-lg hover:text-gray-400">ServiceDetail</Link>
    </div>

    {/* Login Option (not functional) */}
    <div className="flex items-center">
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 cursor-not-allowed" disabled>
        Login
      </button>
    </div>
  </div>
</nav>
      {/* New Div with GitHub written 5 times in a row */}
      <div className="bg-black text-white py-4">
        <div className="container mx-auto px-4 flex justify-center space-x-6">
          <span className="text-2xl font-bold">GitHub</span>
          <span className="text-2xl font-bold">GitHub</span>
          <span className="text-2xl font-bold">GitHub</span>
          <span className="text-2xl font-bold">GitHub</span>
          <span className="text-2xl font-bold">GitHub</span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
