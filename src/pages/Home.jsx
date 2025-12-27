import ProductList from "../components/ProductList";
import React from "react";


const Home = ({ cart, setCart }) => (
  <div className="p-6">
    <ProductList cart={cart} setCart={setCart} />
  </div>
);

export default Home;
