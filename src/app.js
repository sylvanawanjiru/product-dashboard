import React from "react";
import ProductList from "./components/ProductList";

function App() {
  const products = [
    { id: 1, name: "Laptop", price: 1200, inStock: true },
    { id: 2, name: "Headphones", price: 200, inStock: false },
    { id: 3, name: "Keyboard", price: 150, inStock: true },
    { id: 4, name: "Mouse", price: 50, inStock: false },
  ];

  return (
    <div>
      <h1>Product Dashboard</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;
