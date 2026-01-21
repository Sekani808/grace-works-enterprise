import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Laptop } from '@/data/products';

interface WishlistContextType {
  wishlist: string[];
  addToWishlist: (laptopId: string) => void;
  removeFromWishlist: (laptopId: string) => void;
  isInWishlist: (laptopId: string) => boolean;
  clearWishlist: () => void;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const WISHLIST_KEY = 'laptophub_wishlist';

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlist, setWishlist] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (laptopId: string) => {
    if (!wishlist.includes(laptopId)) {
      setWishlist(prev => [...prev, laptopId]);
    }
  };

  const removeFromWishlist = (laptopId: string) => {
    setWishlist(prev => prev.filter(id => id !== laptopId));
  };

  const isInWishlist = (laptopId: string) => {
    return wishlist.includes(laptopId);
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        clearWishlist,
        wishlistCount: wishlist.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
