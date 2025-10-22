import React, { createContext, useState, useContext, useEffect } from 'react';

// Create the context
export const CartContext = createContext();

// Custom hook to use the cart context
export const useCart = () => {
  return useContext(CartContext);
};

// Create a provider component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const localData = localStorage.getItem('cartItems');
      return localData ? JSON.parse(localData) : [];
    } catch (error) {
      console.error("Could not parse cart items from local storage", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const itemInCart = prevItems.find((item) => item.id === product.id);
      if (itemInCart) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      const priceAsString = String(product.price);
      const priceAsNumber = Number(priceAsString.replace('$', ''));
      return [...prevItems, { ...product, price: priceAsNumber, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const increaseQuantity = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // This function is for the CART PAGE (removes item at quantity 0)
  const decreaseQuantity = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ).filter(item => !(item.id === productId && item.quantity <= 1))
    );
  };

  // --- NEW FUNCTION FOR THE PRODUCT PAGE ---
  // This will NOT remove the item, it just removes the quantity selector
  const decreaseProductQuantity = (productId) => {
    setCartItems((prevItems) => {
      const itemInCart = prevItems.find(item => item.id === productId);
      if (itemInCart && itemInCart.quantity > 1) {
        // If quantity is more than 1, just decrease it
        return prevItems.map(item =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      } else {
        // If quantity is 1, remove the item completely to hide the selector
        return prevItems.filter(item => item.id !== productId);
      }
    });
  };

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity, // For cart page
    decreaseProductQuantity, // For product page
    cartCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};