// src/components/ProductModal.js
import React from 'react';

function ProductModal({ product, allProducts, onClose, cart, addToCart, removeFromCart, isItemInCart }) {
  const currentProductId = product._id || product.id;
  const itemIsAdded = isItemInCart(currentProductId);

  // Filter out the active item and pull items from the same category group
  const matchingSimilarProducts = allProducts
    .filter(item => item.category === product.category && String(item._id || item.id) !== String(currentProductId))
    .slice(0, 3);

  const getItemCount = (itemId) => {
    if (!cart) return 0;
    const foundItem = cart.find(item => String(item._id || item.id) === String(itemId));
    return foundItem ? foundItem.quantity : 0;
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
      <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px', maxWidth: '600px', width: '95%', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', maxHeight: '90vh', overflowY: 'auto' }}>
        
        {/* Top bar with close option */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 'bold' }}>Product Details</h2>
          <button onClick={onClose} style={{ border: 'none', background: 'none', fontSize: '1.6rem', cursor: 'pointer', color: '#718096' }}>×</button>
        </div>

        {/* Primary Product Details Layout */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', borderBottom: '1px solid #edf2f7', paddingBottom: '20px' }}>
          <div style={{ width: '140px', height: '140px', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#f7fafc' }}>
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ textAlign: 'left', flex: 1 }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '1.3rem', fontWeight: 'bold' }}>{product.name}</h3>
            <p style={{ margin: '4px 0', color: '#4a5568' }}><strong>Brand:</strong> {product.brand || "ECOM Generic"}</p>
            <p style={{ margin: '4px 0', color: '#4a5568' }}><strong>Color:</strong> {product.color || "Default"}</p>
            <p style={{ margin: '4px 0', color: '#4a5568' }}><strong>Warranty:</strong> {product.warranty || "1 Year"}</p>
            <p style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#2f855a', margin: '8px 0 0 0' }}>${product.price}</p>
            {getItemCount(currentProductId) > 0 && (
              <p style={{ margin: '8px 0 0 0', color: '#2f855a', fontSize: '0.9rem', fontWeight: '600' }}>
                🎒 Already in cart: {getItemCount(currentProductId)}
              </p>
            )}
          </div>
        </div>

        {/* Primary Item Main Action Buttons */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <button 
            onClick={() => addToCart(product)} 
            style={{ flex: 1, backgroundColor: '#2f855a', color: '#fff', padding: '12px', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' }}
          >
            + Add to Cart
          </button>
          {itemIsAdded && (
            <button 
              onClick={() => removeFromCart(currentProductId)} 
              style={{ flex: 1, backgroundColor: '#e53e3e', color: '#fff', padding: '12px', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' }}
            >
              ❌ Remove Item
            </button>
          )}
        </div>

        {/* Similar Suggestions Row */}
        <h4 style={{ textAlign: 'left', margin: '0 0 16px 0', color: '#2d3748', fontWeight: 'bold', borderTop: '1px solid #edf2f7', paddingTop: '16px' }}>Similar Products You Might Like</h4>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-start' }}>
          {matchingSimilarProducts.length === 0 ? (
            <p style={{ color: '#a0aec0', fontSize: '0.9rem', width: '100%', textAlign: 'center' }}>No companion lookalikes in stock.</p>
          ) : (
            matchingSimilarProducts.map(item => {
              const itemId = item._id || item.id;
              const countInCart = getItemCount(itemId);
              const suggestIsAdded = isItemInCart(itemId);

              return (
                <div 
                  key={itemId} 
                  style={{ 
                    border: countInCart > 0 ? '2px solid #2f855a' : '1px solid #edf2f7', 
                    padding: '10px', borderRadius: '12px', width: '31%', 
                    textAlign: 'center', backgroundColor: '#f7fafc', position: 'relative',
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
                  }}
                >
                  {/* Quantity Counter Circle Badge */}
                  {countInCart > 0 && (
                    <span style={{ position: 'absolute', top: '-8px', right: '-8px', backgroundColor: '#2f855a', color: 'white', borderRadius: '50%', width: '22px', height: '22px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', zIndex: 2 }}>
                      {countInCart}
                    </span>
                  )}
                  
                  {/* 📡 CLICK TARGET: Tapping title or image swaps modal state instantly to this item */}
                  <div style={{ cursor: 'pointer' }} onClick={() => { onClose(); window.dispatchEvent(new CustomEvent('changeViewProduct', { detail: item })); }}>
                    <div style={{ width: '100%', height: '70px', borderRadius: '6px', overflow: 'hidden', marginBottom: '6px' }}>
                      <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h5 style={{ fontSize: '0.8rem', margin: '4px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: '600', color: '#2d3748' }}>{item.name}</h5>
                    <p style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#4a5568', margin: '0 0 8px 0' }}>${item.price}</p>
                  </div>

                  {/* 🛠️ DUAL BUTTON GRID FOR THE SUGGESTED ITEMS */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '100%' }}>
                    <button 
                      onClick={() => addToCart(item)} 
                      style={{ backgroundColor: '#2f855a', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.75rem', padding: '4px 2px', cursor: 'pointer', fontWeight: 'bold', width: '100%' }}
                    >
                      + Add
                    </button>
                    {suggestIsAdded && (
                      <button 
                        onClick={() => removeFromCart(itemId)} 
                        style={{ backgroundColor: '#e53e3e', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.75rem', padding: '4px 2px', cursor: 'pointer', fontWeight: 'bold', width: '100%' }}
                      >
                        ❌ Remove
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}

export default ProductModal;
