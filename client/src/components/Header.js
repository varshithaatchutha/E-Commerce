// src/components/Header.js
import React from 'react';

function Header({ cartCount }) {
  return (
    <header style={{
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '10px 40px', 
      backgroundColor: '#f8f9fa',
      borderBottom: '1px solid #e2e8f0'
    }}>
      <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#28a745' }}>
        🛍️ E-Commerce Store
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>🛒 Cart:</span>
        <span style={{
          backgroundColor: '#28a745',
          color: 'white',
          borderRadius: '50%',
          padding: '4px 10px',
          fontWeight: 'bold'
        }}>
          {cartCount}
        </span>
      </div>
    </header>
  );
}

export default Header;
