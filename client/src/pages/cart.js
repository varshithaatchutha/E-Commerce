
import React, {
  useEffect,
  useCallback,
  useContext,
  useState
} from "react";

import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/authContext";
import { CartContext } from "../context/cartContext";
import { apiRequest } from "../services/api";

import "./cart.css";

function Cart() {
  const { token } = useContext(AuthContext);
  const { cart, setCart } = useContext(CartContext);

  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  // FETCH CART
  const fetchCart = useCallback(async () => {
    try {
      const data = await apiRequest("/cart", "GET", null, token);
      setCart(data.cart || data);
    } catch (error) {
      if (error.message === "Cart is empty") {
        setCart({ items: [], totalPrice: 0 });
      } else {
        setMessage(error.message);
      }
    }
  }, [token, setCart]);

  useEffect(() => {
    if (token) {
      fetchCart();
    } else {
      setCart({ items: [], totalPrice: 0 });
    }
  }, [token, fetchCart, setCart]);

  // UPDATE QUANTITY
  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    try {
      await apiRequest(
        "/cart/update",
        "PUT",
        { productId, quantity },
        token
      );

      await fetchCart();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // REMOVE ITEM
  const removeItem = async (productId) => {
    try {
      await apiRequest(
        `/cart/remove/${productId}`,
        "DELETE",
        null,
        token
      );

      await fetchCart();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="cart-page">

      {/* CENTER POPUP MESSAGE */}
      {message && (
        <div className="message-overlay">
          <div className="message-popup">

            <h2>Message</h2>

            <p>{message}</p>

            <button
              className="popup-close-btn"
              onClick={() => setMessage("")}
            >
              Close
            </button>

          </div>
        </div>
      )}

      <h1 className="cart-title">My Cart</h1>

      {!token ? (
        <p className="cart-empty">
          Please login to view your cart.
        </p>
      ) : !cart || cart.items.length === 0 ? (
        <p className="cart-empty">
          Your cart is empty.
        </p>
      ) : (
        <div className="cart-container">

          {/* CART ITEMS */}

          <div className="cart-items">

            {cart.items.map((item) => {
              const product = item.product;
              const productId = product?._id || product;

              return (
                <div className="cart-item" key={productId}>

                  <div>
                    <h3>{product?.name || "Product"}</h3>

                    <p>Price: ₹{item.price}</p>

                    <p>Quantity: {item.quantity}</p>
                  </div>

                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        updateQuantity(
                          productId,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          productId,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>

                    <button
                      className="remove-btn"
                      onClick={() => removeItem(productId)}
                    >
                      Remove
                    </button>

                  </div>

                </div>
              );
            })}

          </div>

          {/* CART SUMMARY */}

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <p>
              Total Items: {cart.items.length}
            </p>

            <h2 className="cart-total">
              Total: ₹{(cart.totalPrice || 0).toFixed(2)}
            </h2>

            <button
              className="proceed-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Pay
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;
