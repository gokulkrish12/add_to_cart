import React from "react";

const ProductCard = ({ product, cart, setCart }) => {
  const addToCart = () => {
    if (cart.find(item => item.id === product.id)) {
      alert("Item already added to the cart");
      return;
    }
    setCart([...cart, product]);
  };

  return (
    <div className="border p-4 rounded flex flex-col">
      <img src={product.image} className="h-40 object-contain mb-3" />
      <h2 className="text-sm font-semibold mb-2">{product.title}</h2>
      <p className="font-bold mb-2">${product.price}</p>
      <button
        onClick={addToCart}
        className="mt-auto bg-blue-600 text-white py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
