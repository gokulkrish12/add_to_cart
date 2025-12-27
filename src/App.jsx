import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CartModal from "./components/CartModal";

function App() {
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Navbar cartCount={cart.length} onCartClick={() => setOpen(true)} />
      <Home cart={cart} setCart={setCart} />
      {open && (
        <CartModal cart={cart} setCart={setCart} onClose={() => setOpen(false)} />
      )}
    </>
  );
}

export default App;
