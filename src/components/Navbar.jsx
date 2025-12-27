import React from "react";

const Navbar = ({ cartCount, onCartClick }) => (
  <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between">
    <h1 className="font-bold text-xl">Krish Store</h1>
    <button
      onClick={onCartClick}
      className="bg-white text-blue-600 px-4 py-2 rounded"
    >
      Cart ({cartCount})
    </button>
  </nav>
);

export default Navbar;
