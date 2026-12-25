import React, { useEffect, useState } from "react";

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [url, setUrl] = useState("http://localhost:3000/products");

  useEffect(() => {
    fetch(url)
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, [url]);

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
      {products.map((product) => (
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
