import React from "react";
import styles from "../styles/ProductCard.module.css";
import Button from "@mui/material/Button";

function ProductCard({ product }) {
  return (
    <div
      className={styles.card}
      style={{
        backgroundColor: product.inStock ? "#c8e6c9" : "#ffcdd2",
      }}
    >
      <h2>{product.name}</h2>
      <p>Price: ${product.price}</p>
      <p>{product.inStock ? "In Stock" : "Out of Stock"}</p>
      <Button variant="contained" disabled={!product.inStock}>
        Buy
      </Button>
    </div>
  );
}

export default ProductCard;
