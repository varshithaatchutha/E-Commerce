
import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";

import { apiRequest } from "../services/api";
import { AuthContext } from "../context/authContext";
import { CartContext } from "../context/cartContext";

import "./productdetails.css";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [message, setMessage] = useState("");

  const { token } = useContext(AuthContext);
  const { cart, setCart } = useContext(CartContext);

  // FETCH PRODUCT
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest(`/products/${id}`);
        setProduct(data.product || data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // CHECK WHETHER PRODUCT IS IN CART
  const isAdded = (cart?.items || []).some((item) => {
    const itemProductId = item.product?._id || item.product;
    return String(itemProductId) === String(product?._id);
  });

  // ADD TO CART
  const addToCart = async () => {
    try {
      if (!token) {
        setMessage("Please login to add products to cart");
        return;
      }

      setAdding(true);

      const data = await apiRequest(
        "/cart/add",
        "POST",
        {
          productId: product._id,
          quantity: 1
        },
        token
      );

      setCart(data.cart || data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setAdding(false);
    }
  };

  // REMOVE FROM CART
  const removeFromCart = async () => {
    try {
      if (!token) {
        setMessage("Please login first");
        return;
      }

      setRemoving(true);

      const data = await apiRequest(
        `/cart/remove/${product._id}`,
        "DELETE",
        null,
        token
      );

      setCart(data.cart || data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setRemoving(false);
    }
  };

  if (loading) {
    return <div className="product-details-message">Loading product...</div>;
  }

  if (error || !product) {
    return (
      <div className="product-details-message">
        <h2>{error || "Product not found"}</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-details-container">

      {/* CENTER POPUP MESSAGE */}
      {message && (
        <div className="message-overlay">
          <div className="message-popup">
            <h2>Login Required</h2>

            <p>{message}</p>

            <Link to="/login" className="popup-login-btn">
              Login
            </Link>

            <button
              className="popup-close-btn"
              onClick={() => setMessage("")}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="product-details-card">

        <div className="product-details-image">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/images/not avilable.jpg";
            }}
          />
        </div>

        <div className="product-details-info">
          <p className="product-details-label">Product Details</p>

          <h1>{product.name}</h1>

          <p className="product-details-price">
            ₹{product.price}
          </p>

          <div className="product-details-specifications">
            <p><strong>Brand:</strong> {product.brand || "Not specified"}</p>
            <p><strong>Category:</strong> {product.category || "Not specified"}</p>
            <p><strong>Color:</strong> {product.color || "Not specified"}</p>
            <p><strong>Warranty:</strong> {product.warranty || "Not specified"}</p>
          </div>

          {isAdded ? (
            <button
              className="details-remove-cart-btn"
              onClick={removeFromCart}
              disabled={removing}
            >
              {removing ? "Removing..." : "Remove from Cart"}
            </button>
          ) : (
            <button
              className="details-add-cart-btn"
              onClick={addToCart}
              disabled={adding}
            >
              {adding ? "Adding..." : "Add to Cart"}
            </button>
          )}

          <Link to="/products" className="back-products-btn">
            Back to Products
          </Link>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;
