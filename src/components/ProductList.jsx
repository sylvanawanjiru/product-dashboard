import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products }) {
  // Conditional rendering: show message if no products in stock
  const inStockProducts = products.filter((p) => p.inStock);

  return (
    <>
      {inStockProducts.length === 0 ? (
        <p>No products in stock</p>
      ) : (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      )}
    </>
  );
}

export default ProductList;
