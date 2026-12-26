// src/App.js
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ProductModal from './components/ProductModal';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // 📡 1. READ: Fetch products from server on mount/load
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/products');
      const data = await response.json();
      setProducts(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (error) {
      console.error("Error communicating with server:", error);
      setProducts([]);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []); // Fires automatically when the page loads

  // 2. CRUD: Add Item / Increment Quantity
  const addToCart = (product) => {
    const incomingId = String(product._id || product.id);
    setCart(prevCart => {
      const existing = prevCart.find(item => String(item._id || item.id) === incomingId);
      if (existing) {
        return prevCart.map(item => String(item._id || item.id) === incomingId 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // 3. CRUD: Delete Item from Cart Tally
  const removeFromCart = (productId) => {
    const targetId = String(productId);
    setCart(prevCart => prevCart.filter(item => String(item._id || item.id) !== targetId));
  };

  // 🔎 Helper: Strict evaluation logic for matching IDs
  const isItemInCart = (productId) => {
    const targetId = String(productId);
    return cart.some(item => String(item._id || item.id) === targetId);
  };

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '100px', fontSize: '1.5rem' }}>Loading recommendation feeds...</div>;
  }

  return (
    <div className="App" style={{ backgroundColor: '#f7fafc', minHeight: '100vh' }}>
      <Header cartCount={totalCartCount} />
      
      <ProductList 
        products={products} 
        addToCart={addToCart} 
        removeFromCart={removeFromCart}
        isItemInCart={isItemInCart}
        onViewDetails={(prod) => setSelectedProduct(prod)} 
      />

      {/* ✅ FIXED INSTANCE: Passing all functions seamlessly to prevent structural state breaks */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          allProducts={products}
          cart={cart}
          onClose={() => setSelectedProduct(null)}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          isItemInCart={isItemInCart}
        />
      )}
    </div>
  );
}

export default App;
