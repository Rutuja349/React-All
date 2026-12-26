import React, { useState } from "react";
import useFetch from "../hooks/useFetch";

const ProductsList = () => {
  const [url, setUrl] = useState("http://localhost:3000/products");

  const { data: products, loading, error } = useFetch(url);

  return (
    <div className="main">
      <div className="filters">
        <button onClick={() => setUrl("http://localhost:3000/products")}>
          All Products
        </button>
        <button
          onClick={() => setUrl("http://localhost:3000/products?in_stock=true")}
        >
          Available Products
        </button>
      </div>
      {loading && <p>Loading Products...</p>}
      {error && <p>Not Found</p>}
      {products && products.map((product) => (
        <div className="card" key={product.id}>
          <p className="id">{product.id}</p>
          <p className="name">{product.name}</p>
          <p className="price">{product.price}</p>
          <p className={product.in_stock ? "stock" : "unstock"}>
            {product.in_stock ? "Stock" : "Unavailable"}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProductsList;
