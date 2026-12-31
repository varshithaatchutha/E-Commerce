
import React from "react";
import "./ProductItem.css";
function ProductItem({
  product,
  addToCart,
  removeFromCart,
  isItemInCart,
  onViewDetails
}) {
  const currentId = product._id;

  const isAdded = isItemInCart(currentId);

  return (
    <div
      style={{
        border: "1px solid #e2e8f0",
        borderRadius: "12px",
        padding: "16px",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        textAlign: "center",
        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)"
      }}
    >
      <div
        onClick={() => onViewDetails(product)}
        style={{
          width: "100%",
          height: "180px",
          borderRadius: "8px",
          overflow: "hidden",
          marginBottom: "12px",
          cursor: "pointer"
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/images/not avilable.jpg";
          }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover"
          }}
        />
      </div>

      <h3
        onClick={() => onViewDetails(product)}
        style={{
          cursor: "pointer",
          fontSize: "1.1rem",
          fontWeight: "600",
          margin: "8px 0",
          color: "#2d3748"
        }}
      >
        {product.name}
      </h3>

      <p
        style={{
          fontWeight: "bold",
          fontSize: "1.1rem",
          color: "#4a5568",
          marginBottom: "16px"
        }}
      >
        ₹{product.price}
      </p>

      <div style={{ display: "flex", gap: "8px", width: "100%" }}>
        <button
          type="button"
          onClick={() => addToCart(product)}
          style={{
            flex: 1,
            padding: "10px",
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Add to Cart
        </button>

        {isAdded && (
          <button
            type="button"
            onClick={() => removeFromCart(currentId)}
            style={{
              flex: 1,
              padding: "10px",
              backgroundColor: "#dc2626",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

export default ProductItem;
