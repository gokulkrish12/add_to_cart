import React from "react";


const CartModal = ({ cart, setCart, onClose }) => {
  const remove = id => setCart(cart.filter(i => i.id !== id));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white w-11/12 md:w-1/2 p-6 rounded">
        <h2 className="text-xl font-bold mb-4">Cart ({cart.length})</h2>

        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map(item => (
            <div key={item.id} className="flex justify-between mb-2">
              <span className="text-sm">{item.title}</span>
              <button
                onClick={() => remove(item.id)}
                className="text-red-600"
              >
                Remove
              </button>
            </div>
          ))
        )}

        <button
          onClick={onClose}
          className="mt-4 bg-gray-800 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default CartModal;
