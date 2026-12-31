
import React from "react";
import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  return (
    <div className="home-container">
      <section className="hero-section">
        <h1>Welcome to E-Commerce Store</h1>

        <p>
          Find your favourite products at the best prices.
          Discover quality products for your everyday needs.
        </p>

        <Link to="/products" className="shop-now-btn">
          Shop Now
        </Link>
      </section>
    </div>
  );
}

export default Home;
