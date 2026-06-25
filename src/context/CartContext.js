import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartService } from '../api/cartService'; 

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadCart = async () => {
    setIsLoading(true);
    try {
      const data = await cartService.getCart();
      setCartItems(data.items || []);
    } catch (error) {
      console.error("خطأ في تحميل السلة:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const addToCart = async (product) => {
    try {
      const qtyToAdd = product.quantity || 1;
      const data = await cartService.addToCart(product._id, qtyToAdd, product);
      setCartItems(data.items || []);
    } catch (error) {
      console.error("خطأ أثناء الإضافة للسلة:", error);
    }
  };

  const updateQuantity = async (id, change, currentQty) => {
    try {
      const newQty = currentQty + change;
      if (newQty < 1) return;

      const data = await cartService.updateQuantity(id, newQty);
      setCartItems(data.items || []);
    } catch (error) {
      console.error("خطأ أثناء تحديث الكمية:", error);
    }
  };

  const removeItem = async (id) => {
    try {
      const data = await cartService.removeFromCart(id);
      setCartItems(data.items || []);
    } catch (error) {
      console.error("خطأ أثناء إزالة المنتج:", error);
    }
  };

  const restoreItem = async (product, index) => {
    try {
      const data = await cartService.addToCart(product._id, product.quantity || 1, product, index);
      setCartItems(data.items || []);
    } catch (error) {
      console.error("خطأ أثناء استعادة المنتج:", error);
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, isLoading, addToCart, updateQuantity, removeItem, restoreItem }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);