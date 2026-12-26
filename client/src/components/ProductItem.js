// src/components/ProductItem.js
import React from 'react';

function ProductItem({ product, addToCart, removeFromCart, isItemInCart, onViewDetails }) {
  // Extract identifiers safely to support both number IDs and server String _ids
  const currentId = product._id || product.id;
  const isAdded = isItemInCart(currentId);
  console.log(product.name, "=>", product.image);
  return (
    <div style={{
      border: '1px solid #e2e8f0', 
      borderRadius: '12px', 
      padding: '16px',
      backgroundColor: '#fff', 
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'space-between', 
      textAlign: 'center', 
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
    }}>
      {/* Product Image Viewer Container */}
      <div 
        onClick={() => onViewDetails(product)}
        style={{ width: '100%', height: '180px', borderRadius: '8px', overflow: 'hidden', marginBottom: '12px', cursor: 'pointer' }}
      >
        <img src={product.image} alt={product.name} 
         onError={(e) => {
          console.log("Failed image URL:", e.currentTarget.src, e.currentTarget.alt);
        e.target.onerror = null;
        e.target.src = "/images/not avilable.jpg";
        }}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Product Titles */}
      <h3 
        onClick={() => onViewDetails(product)} 
        style={{ cursor: 'pointer', fontSize: '1.1rem', fontWeight: '600', margin: '8px 0', color: '#2d3748' }}
      >
        {product.name}
      </h3>
      <p style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#4a5568', marginBottom: '16px' }}>${product.price}</p>

      {/* ✅ FLEXBOX DUAL BUTTON COMPONENT GRID (Add and Remove render together) */}
      <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
        <button 
          onClick={() => addToCart(product)}
          style={{ 
            flex: 1, 
            backgroundColor: '#2f855a', 
            color: '#fff', 
            border: 'none', 
            padding: '10px 4px', 
            borderRadius: '6px', 
            cursor: 'pointer', 
            fontWeight: 'bold',
            fontSize: '0.9rem'
          }}
        >
          Add to Cart
        </button>

        {isAdded && (
          <button 
            onClick={() => removeFromCart(currentId)}
            style={{ 
              flex: 1, 
              backgroundColor: '#e53e3e', 
              color: '#fff', 
              border: 'none', 
              padding: '10px 4px', 
              borderRadius: '6px', 
              cursor: 'pointer', 
              fontWeight: 'bold',
              fontSize: '0.9rem'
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
