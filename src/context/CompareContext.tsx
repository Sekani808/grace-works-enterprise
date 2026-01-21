import { createContext, useContext, useState, ReactNode } from 'react';
import type { Laptop } from '@/data/products';

interface CompareContextType {
  compareList: Laptop[];
  addToCompare: (laptop: Laptop) => void;
  removeFromCompare: (laptopId: string) => void;
  clearCompare: () => void;
  isInCompare: (laptopId: string) => boolean;
  isCompareOpen: boolean;
  setIsCompareOpen: (open: boolean) => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export const CompareProvider = ({ children }: { children: ReactNode }) => {
  const [compareList, setCompareList] = useState<Laptop[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const addToCompare = (laptop: Laptop) => {
    if (compareList.length < 3 && !compareList.find(l => l.id === laptop.id)) {
      setCompareList(prev => [...prev, laptop]);
    }
  };

  const removeFromCompare = (laptopId: string) => {
    setCompareList(prev => prev.filter(l => l.id !== laptopId));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const isInCompare = (laptopId: string) => {
    return compareList.some(l => l.id === laptopId);
  };

  return (
    <CompareContext.Provider
      value={{
        compareList,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        isCompareOpen,
        setIsCompareOpen,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};
