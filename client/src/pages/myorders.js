
import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/authContext";
import { apiRequest } from "../services/api";

import "./myorders.css";

function MyOrders() {
  const { token } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await apiRequest(
          "/orders/myorders",
          "GET",
          null,
          token
        );

        setOrders(data.orders || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [token]);

  if (!token) {
    return (
      <div className="orders-page">
        <h2>Please login to view your orders.</h2>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="orders-page">
        <h2>Loading orders...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page">
        <p className="orders-error">{error}</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <h2>You have not placed any orders yet.</h2>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1 className="orders-title">My Orders</h1>

      <div className="orders-container">
        {orders.map((order) => (
          <div className="order-card" key={order._id}>

            <div className="order-header">
              <div>
                <h3>Order Details</h3>
                <p className="order-id">Order ID: {order._id}</p>
              </div>

              <span className="order-status">
                {order.orderStatus}
              </span>
            </div>

            <div className="order-info">
              <p>
                <strong>Payment Method:</strong>{" "}
                {order.paymentMethod}
              </p>

              <p>
                <strong>Delivery Address:</strong>{" "}
                {order.deliveryAddress}
              </p>
            </div>

            <div className="ordered-products">
              <h3>Ordered Products</h3>

              {order.items.map((item, index) => (
                <div
                  className="ordered-product"
                  key={item._id || index}
                >
                  <div>
                    <h4>
                      {item.name ||
                        item.product?.name ||
                        "Product unavailable"}
                    </h4>

                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ₹{Number(item.price).toFixed(2)}</p>
                  </div>

                  <h4>
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </h4>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <h3>
                Total: ₹{Number(order.totalAmount).toFixed(2)}
              </h3>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default MyOrders;
