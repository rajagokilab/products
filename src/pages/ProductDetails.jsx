import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../products";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div>
      <h2>{product.name}</h2>
      <p><strong>Price:</strong> ${product.price}</p>
      <p>{product.description}</p>
      <Link to="/" className="button">Back to Products</Link>
    </div>
  );
}
