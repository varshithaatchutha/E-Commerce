import React from "react";
import ProductItem from "./ProductItem";
import "./productlist.css";

function ProductList({
  products = [],
  addToCart,
  removeFromCart,
  isItemInCart,
  onViewDetails,
  onQuickView
}) {
  const safeProducts = Array.isArray(products) ? products : [];

  return (
    <div className="product-list-container">
      <h2 className="product-list-title">
        Available Products
      </h2>

      {safeProducts.length === 0 ? (
        <p className="empty-products">
          No products available.
        </p>
      ) : (
        <div className="product-grid">
          {safeProducts.map((product) => (
            <ProductItem
              key={product._id}
              product={product}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              isItemInCart={isItemInCart}
              onViewDetails={onViewDetails}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
