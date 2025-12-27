import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import React from "react";


const ProductList = ({ cart, setCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(setProducts);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          cart={cart}
          setCart={setCart}
        />
      ))}
    </div>
  );
};

export default ProductList;
