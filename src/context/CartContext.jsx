import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "فستان سهرة أنيق",
      price: 79.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1566174053879-31528523f8ae?ixlib=rb-4.0.3",
      size: "M",
      availableSizes: ["XS", "S", "M", "L", "XL"],
      color: "أزرق داكن",
      availableColors: [
        { name: "أزرق داكن", hex: "#1e3a8a" },
        { name: "أحمر", hex: "#dc2626" },
        { name: "أسود", hex: "#171717" },
        { name: "ذهبي", hex: "#b45309" },
      ],
    },
    {
      id: 2,
      name: "فستان صيفي مزهر",
      price: 59.99,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3",
      size: "S",
      availableSizes: ["XS", "S", "M", "L"],
      color: "زهري مزهر",
      availableColors: [
        { name: "زهري مزهر", hex: "#ec4899" },
        { name: "أخضر فاتح", hex: "#22c55e" },
        { name: "أزرق سماوي", hex: "#0ea5e9" },
        { name: "بنفسجي", hex: "#7c3aed" },
      ],
    },
  ]);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => 
          item.id === product.id && 
          item.size === product.size && 
          item.color === product.color
      );
      
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id && 
          item.size === product.size && 
          item.color === product.color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity, newSize, newColor) => {
    if (newQuantity < 1) return;
    
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? { 
              ...item, 
              quantity: newQuantity,
              size: newSize || item.size,
              color: newColor || item.color
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0).toFixed(2);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
