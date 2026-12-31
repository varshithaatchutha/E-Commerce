
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/authContext";
import { CartContext } from "../context/cartContext";
import { apiRequest } from "../services/api";

import "./checkout.css";

function Checkout() {
  const { token } = useContext(AuthContext);
  const { cart, setCart } = useContext(CartContext);

  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!cart?.items?.length) {
      setError("Your cart is empty.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await apiRequest(
        "/orders/create",
        "POST",
        {
          deliveryAddress: address,
          phone: phone
        },
        token
      );

      setCart({ items: [], totalPrice: 0 });

      navigate("/my-orders");

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="checkout-page">
        <h2>Please login before checkout.</h2>
      </div>
    );
  }

  if (!cart?.items?.length) {
    return (
      <div className="checkout-page">
        <h2>Your cart is empty.</h2>
        <button onClick={() => navigate("/cart")}>
          Go to Cart
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      {/* CENTER ERROR POPUP */}
      {error && (
        <div className="message-overlay">
          <div className="message-popup">

            <h2>Checkout Message</h2>

            <p>{error}</p>

            <button
              className="popup-close-btn"
              onClick={() => setError("")}
            >
              Close
            </button>

          </div>
        </div>
      )}

      <h1 className="checkout-title">Checkout</h1>

      <div className="checkout-container">

        {/* PRODUCT DETAILS */}

        <div className="checkout-products">

          <h2>Your Products</h2>

          {cart.items.map((item) => {
            const product = item.product;

            return (
              <div
                className="checkout-product"
                key={product?._id || product}
              >
                <div>
                  <h3>{product?.name || "Product"}</h3>
                  <p>Price: ₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <h3>
                  ₹{item.price * item.quantity}
                </h3>
              </div>
            );
          })}

          <div className="checkout-total">
            <h2>
              Total: ₹{(cart.totalPrice || 0).toFixed(2)}
            </h2>
          </div>

        </div>

        {/* DELIVERY DETAILS */}

        <form
          className="checkout-form"
          onSubmit={handleOrder}
        >

          <h2>Delivery Details</h2>

          <label>Delivery Address</label>

          <textarea
            placeholder="Enter your delivery address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <label>Phone Number</label>

          <input
            type="tel"
            placeholder="Enter your 10-digit phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            pattern="[0-9]{10}"
            maxLength="10"
            minLength="10"
            required
          />

          <h3>Payment Method</h3>

          <p className="payment-method">
            Cash on Delivery (COD)
          </p>

          <button
            type="submit"
            className="continue-btn"
            disabled={loading}
          >
            {loading ? "Processing..." : "Continue"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Checkout;
