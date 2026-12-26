import React, { createContext, useState, useEffect } from 'react';

export const ItemContext = createContext();

export const ItemProvider = ({ children }) => {
  // 1. Initial product list catalog
  const [products] = useState([
    { id: 1, name: 'Wireless Headphones', price: 29.99, image: 'https://unsplash.com' },
    { id: 2, name: 'Minimalist Smart Watch', price: 49.99, image: 'https://unsplash.com' },
    { id: 3, name: 'Mechanical Keyboard', price: 89.99, image: 'https://unsplash.com' },
    { id: 4, name: 'Wireless Gaming Mouse', price: 39.99, image: 'https://unsplash.com' },
    { id: 5, name: 'Classic Leather Boots', price: 119.99, image: 'https://unsplash.com' },
    { id: 6, name: 'Canvas Backpack', price: 45.00, image: 'https://unsplash.com' },
    { id: 7, name: 'Vintage Sunglasses', price: 18.50, image: 'https://unsplash.com' },
    { id: 8, name: 'Denim Jacket', price: 65.00, image: 'https://unsplash.com' },
    { id: 9, name: 'Stainless Water Bottle', price: 24.99, image: 'https://unsplash.com' },
    { id: 10, name: 'Scented Soy Candle', price: 14.99, image: 'https://unsplash.com' },
    { id: 11, name: 'Ceramic Coffee Mug', price: 12.00, image: 'https://unsplash.com' },
    { id: 12, name: 'Desk Organizer Tray', price: 19.99, image: 'https://unsplash.com' }
  ]);

  // 2. Load the cart from localStorage on startup, or fall back to an empty array
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('ecommerce_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 3. Keep localStorage synchronized whenever the cart changes
  useEffect(() => {
    localStorage.setItem('ecommerce_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Optional: A helper function to clear the cart entirely
  const clearCart = () => {
    setCart([]);
  };

  return (
    <ItemContext.Provider value={{ products, cart, addToCart, clearCart }}>
      {children}
    </ItemContext.Provider>
  );
};
