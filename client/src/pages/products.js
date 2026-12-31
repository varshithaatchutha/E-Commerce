
import React, {
  useEffect,
  useState,
  useContext
} from "react";

import { useNavigate } from "react-router-dom";

import { apiRequest } from "../services/api";
import { AuthContext } from "../context/authContext";
import { CartContext } from "../context/cartContext";

import ProductList from "../components/ProductList";
import "./productdetails.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const { token } = useContext(AuthContext);
  const { cart, setCart } = useContext(CartContext);

  // FETCH PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await apiRequest("/products");
        const productList = data.products || data;

        setProducts(
          Array.isArray(productList) ? productList : []
        );
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // FETCH USER CART
  useEffect(() => {
    const fetchCart = async () => {
      if (!token) {
        setCart({ items: [], totalPrice: 0 });
        return;
      }

      try {
        const data = await apiRequest(
          "/cart",
          "GET",
          null,
          token
        );

        setCart(data.cart || data);
      } catch (error) {
        console.error("Error fetching cart:", error);
        setCart({ items: [], totalPrice: 0 });
      }
    };

    fetchCart();
  }, [token, setCart]);

  // SEARCH PRODUCTS BY NAME OR BRAND
  const filteredProducts = products.filter((product) => {
    const searchText = search.trim().toLowerCase();

    return (
      (product.name || "").toLowerCase().includes(searchText) ||
      (product.brand || "").toLowerCase().includes(searchText)
    );
  });

  // CHECK WHETHER PRODUCT IS IN CART
  const isItemInCart = (productId) => {
    const cartItems = cart?.items || [];

    return cartItems.some((item) => {
      const itemProductId =
        item.product?._id || item.product;

      return String(itemProductId) === String(productId);
    });
  };

  // ADD TO CART
  const addToCart = async (productOrId) => {
    try {
      if (!token) {
        setMessage("Please login to add products to cart");
        return;
      }

      const productId =
        typeof productOrId === "object"
          ? productOrId._id
          : productOrId;

      if (!productId) {
        setMessage("Product ID is missing");
        return;
      }

      const data = await apiRequest(
        "/cart/add",
        "POST",
        { productId, quantity: 1 },
        token
      );

      setCart(data.cart || data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  // REMOVE FROM CART
  const removeFromCart = async (productId) => {
    try {
      if (!token) {
        setMessage("Please login first");
        return;
      }

      const data = await apiRequest(
        `/cart/remove/${productId}`,
        "DELETE",
        null,
        token
      );

      setCart(data.cart || data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  // OPEN FULL PRODUCT DETAILS PAGE
  const openProductDetails = (product) => {
    if (!product.productId) {
      setMessage("Product numeric ID is missing");
      console.error("Selected product:", product);
      return;
    }

    navigate(`/products/${product.productId}`);
  };

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "40px" }}>
        Loading products...
      </h2>
    );
  }

  return (
    <div>
      {/* CENTER POPUP MESSAGE */}
      {message && (
        <div className="message-overlay">
          <div className="message-popup">
            <h2>Login Required</h2>
            <p>{message}</p>

            <button
              className="popup-login-btn"
              onClick={() => {
                setMessage("");
                navigate("/login");
              }}
            >
              Login
            </button>

            <button
              className="popup-close-btn"
              onClick={() => setMessage("")}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* SEARCH BAR */}
      <div className="search-container">
        <span className="search-icon">🔍</span>

        <input
          type="text"
          placeholder="Search products by name or brand..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />

        {search && (
          <button
            type="button"
            className="clear-search"
            onClick={() => setSearch("")}
          >
            ×
          </button>
        )}
      </div>

      {filteredProducts.length === 0 && (
        <p style={{ textAlign: "center" }}>
          No products found.
        </p>
      )}

      <ProductList
        products={filteredProducts}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        isItemInCart={isItemInCart}
        onViewDetails={openProductDetails}
      />
    </div>
  );
}

export default Products;
