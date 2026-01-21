import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Laptop } from '@/data/products';
import { laptops as allLaptops } from '@/data/products';

interface CartItem {
  laptopId: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  cartItems: Laptop[];
  cartCount: number;
  totalPrice: number;
  addToCart: (laptopId: string) => void;
  removeFromCart: (laptopId: string) => void;
  updateQuantity: (laptopId: string, quantity: number) => void;
  isInCart: (laptopId: string) => boolean;
  getQuantity: (laptopId: string) => number;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const cartItems = cart
    .map(item => allLaptops.find(l => l.id === item.laptopId))
    .filter((laptop): laptop is Laptop => laptop !== undefined);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = cart.reduce((sum, item) => {
    const laptop = allLaptops.find(l => l.id === item.laptopId);
    return sum + (laptop ? laptop.price * item.quantity : 0);
  }, 0);

  const addToCart = (laptopId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.laptopId === laptopId);
      if (existing) {
        return prev.map(item =>
          item.laptopId === laptopId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { laptopId, quantity: 1 }];
    });
  };

  const removeFromCart = (laptopId: string) => {
    setCart(prev => prev.filter(item => item.laptopId !== laptopId));
  };

  const updateQuantity = (laptopId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(laptopId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.laptopId === laptopId ? { ...item, quantity } : item
      )
    );
  };

  const isInCart = (laptopId: string) => cart.some(item => item.laptopId === laptopId);

  const getQuantity = (laptopId: string) => {
    const item = cart.find(item => item.laptopId === laptopId);
    return item ? item.quantity : 0;
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItems,
        cartCount,
        totalPrice,
        addToCart,
        removeFromCart,
        updateQuantity,
        isInCart,
        getQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
