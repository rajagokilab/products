import React from "react";
import { Link } from "react-router-dom";
import products from "../products";

export default function ProductList() {
  return (
    <div>
      <h2>Product List</h2>
      <ul className="list">
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/product/${product.id}`}>
              {product.name} - ${product.price}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
