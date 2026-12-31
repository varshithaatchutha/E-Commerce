
import React, {
  useState,
  useEffect,
  useContext,
  useCallback
} from "react";

import { AuthContext } from "../context/authContext";
import { apiRequest } from "../services/api";

function AdminOrders() {
  const { token } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET ALL ORDERS
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await apiRequest(
        "/orders/all",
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
  }, [token]);

  // FETCH ORDERS
  useEffect(() => {
    if (token) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [token, fetchOrders]);

  // UPDATE ORDER STATUS
  const handleStatusChange = async (orderId, orderStatus) => {
    try {
      await apiRequest(
        `/orders/update-status/${orderId}`,
        "PUT",
        { orderStatus },
        token
      );

      alert("Order status updated successfully!");

      fetchOrders();

    } catch (error) {
      alert(error.message);
    }
  };

  if (!token) {
    return <h2>Please login as admin.</h2>;
  }

  if (loading) {
    return <h2>Loading orders...</h2>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Admin - Manage Orders</h1>

      {orders.length === 0 ? (
        <h2>No orders found.</h2>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "8px"
            }}
          >
            <h3>Order ID: {order._id}</h3>

            <h4>Customer Details</h4>

            <p>
              Name: {order.user?.name || "Unavailable"}
            </p>

            <p>
              Email: {order.user?.email || "Unavailable"}
            </p>

            <p>Phone: {order.phone}</p>

            <h4>Ordered Products</h4>

            {order.items.map((item, index) => (
              <div key={item._id || index}>
                <p>
                  Product: {item.name || item.product?.name || "Unavailable"}
                </p>

                <p>Quantity: {item.quantity}</p>

                <p>Price: ₹{item.price}</p>
              </div>
            ))}

            <h4>Delivery Details</h4>

            <p>Address: {order.deliveryAddress}</p>

            <p>Total Amount: ₹{order.totalAmount}</p>

            <p>Payment Method: {order.paymentMethod}</p>

            <h4>Order Status</h4>

            <select
              value={order.orderStatus}
              onChange={(e) =>
                handleStatusChange(order._id, e.target.value)
              }
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminOrders;
