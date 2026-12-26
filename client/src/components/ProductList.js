// src/components/ProductList.js
import React from 'react';
import ProductItem from './ProductItem';

function ProductList({ products = [], addToCart, removeFromCart, isItemInCart, onViewDetails }) {
  // Ensure products is always a valid array before calling .map()
  const safeProducts = Array.isArray(products) ? products : [];

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '32px', fontSize: '2.2rem', color: '#1a202c', fontWeight: 'bold' }}>
        Available Products
      </h2>
      
      {safeProducts.length === 0 ? (
        <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#4a5568' }}>
          Loading products or no products available. Make sure your backend server is running on port 5000.
        </p>
      ) : (
        /* 🛠️ MEGA GRID CONTAINER */
        <div className="product-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)', // Sets default base layout to exactly 3 columns
          gap: '24px'
        }}>
          {safeProducts.map(product => (
            <ProductItem 
              key={product._id || product.id} 
              product={product} 
              addToCart={addToCart} 
              removeFromCart={removeFromCart}   
              isItemInCart={isItemInCart}       
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}

      {/* 🎨 CSS LAYOUT CONTROL RULES */}
      <style>{`
        /* rule 1: First item spans all 3 columns (takes up the whole row) */
        .product-grid > div:nth-child(1) {
          grid-column: span 3;
        }

        /* rule 2: After 3 rows of 3 items (item 1 + 9 items = 10), item 11 breaks wide again */
        .product-grid > div:nth-child(11) {
          grid-column: span 3;
        }
      `}</style>
    </div>
  );
}

export default ProductList;
