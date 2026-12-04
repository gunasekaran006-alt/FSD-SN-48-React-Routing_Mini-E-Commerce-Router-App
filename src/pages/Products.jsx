import React from "react";
import { useLoaderData } from "react-router-dom";

export async function productsLoader() {
  const response = await fetch("https://fakestoreapi.com/products?limit=8");
  if (!response.ok) {
    throw new Response("Failed to load products from API", {
      status: response.status,
      statusText: "API Error",
    });
  }
  return response.json();
}

function Products() {
  const products = useLoaderData();

  return (
    <section>
      <h1 className="page-title">Our Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} className="product-img" />
            <h3 className="product-title">{product.title}</h3>
            <p className="product-category">{product.category}</p>
            <p className="product-price">${product.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;