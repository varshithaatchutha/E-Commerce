
import React from "react";

function ProductModal({
  product,
  allProducts = [],
  onClose,
  cart,
  addToCart,
  removeFromCart,
  isItemInCart
}) {
  if (!product) return null;

  const currentProductId = product._id;

  const cartItems = cart?.items || [];

  const getItemCount = (productId) => {
    const item = cartItems.find(
      (item) =>
        String(item.product?._id || item.product) ===
        String(productId)
    );

    return item ? item.quantity : 0;
  };

  const similarProducts = allProducts
    .filter(
      (item) =>
        item.category === product.category &&
        String(item._id) !== String(currentProductId)
    )
    .slice(0, 3);

  const openSimilarProduct = (item) => {
    window.dispatchEvent(
      new CustomEvent("changeViewProduct", {
        detail: item
      })
    );

    onClose();
  };

  const isAdded = isItemInCart(currentProductId);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        padding: "20px",
        overflowY: "auto"
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "#fff",
          borderRadius: "12px",
          padding: "25px",
          width: "100%",
          maxWidth: "650px",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative"
        }}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            position: "absolute",
            right: "15px",
            top: "15px",
            border: "none",
            background: "none",
            fontSize: "24px",
            cursor: "pointer"
          }}
        >
          ×
        </button>

        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/images/not avilable.jpg";
          }}
          style={{
            width: "100%",
            height: "250px",
            objectFit: "contain",
            marginBottom: "15px"
          }}
        />

        <h2>{product.name}</h2>

        <p><strong>Price:</strong> ₹{product.price}</p>
        <p><strong>Brand:</strong> {product.brand || "N/A"}</p>
        <p><strong>Category:</strong> {product.category || "N/A"}</p>
        <p><strong>Color:</strong> {product.color || "N/A"}</p>
        <p><strong>Warranty:</strong> {product.warranty || "N/A"}</p>

        <p>
          <strong>In your cart:</strong>{" "}
          {getItemCount(currentProductId)}
        </p>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            type="button"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          {isAdded && (
            <button
              type="button"
              onClick={() => removeFromCart(currentProductId)}
            >
              Remove
            </button>
          )}
        </div>

        {similarProducts.length > 0 && (
          <>
            <h3 style={{ marginTop: "25px" }}>
              Similar Products
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                gap: "12px"
              }}
            >
              {similarProducts.map((item) => (
                <div
                  key={item._id}
                  onClick={() => openSimilarProduct(item)}
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    padding: "10px",
                    cursor: "pointer",
                    textAlign: "center"
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "100%",
                      height: "100px",
                      objectFit: "contain"
                    }}
                  />

                  <p>{item.name}</p>
                  <strong>₹{item.price}</strong>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ProductModal;
