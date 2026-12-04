import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <h1>Welcome to MiniShop</h1>
      <p>
        Explore our curated collection of electronics, fashion, and accessories
        with seamless single-page navigation.
      </p>
      <Link to="/products" className="btn-primary">
        Browse Products
      </Link>
    </section>
  );
}

export default Home;