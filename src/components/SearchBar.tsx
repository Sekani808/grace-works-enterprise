import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { laptops, formatPrice } from '@/data/products';

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchBar = ({ isOpen, onClose }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(laptops);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults(laptops.slice(0, 4));
    } else {
      const filtered = laptops.filter(
        (laptop) =>
          laptop.name.toLowerCase().includes(query.toLowerCase()) ||
          laptop.brand.toLowerCase().includes(query.toLowerCase()) ||
          laptop.processor.toLowerCase().includes(query.toLowerCase()) ||
          laptop.category.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  const handleSelect = (laptopId: string) => {
    navigate(`/product/${laptopId}`);
    onClose();
    setQuery('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-foreground/50 backdrop-blur-sm animate-fade-in">
      <div className="container mx-auto px-4 pt-24">
        <div className="bg-card rounded-2xl shadow-2xl max-w-2xl mx-auto overflow-hidden animate-scale-in">
          {/* Search Input */}
          <div className="flex items-center gap-4 p-4 border-b border-border">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search laptops by name, brand, or specs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-card-foreground placeholder:text-muted-foreground"
            />
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Results */}
          <div className="max-h-96 overflow-y-auto">
            {results.length > 0 ? (
              <div className="p-2">
                {results.map((laptop) => (
                  <button
                    key={laptop.id}
                    onClick={() => handleSelect(laptop.id)}
                    className="w-full flex items-center gap-4 p-3 hover:bg-muted rounded-xl transition-colors text-left"
                  >
                    <img
                      src={laptop.image}
                      alt={laptop.name}
                      className="w-16 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-card-foreground truncate">
                        {laptop.name}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {laptop.brand} • {laptop.processor}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-accent">{formatPrice(laptop.price)}</p>
                      <p className="text-xs text-muted-foreground">{laptop.condition}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <p>No laptops found matching "{query}"</p>
                <p className="text-sm mt-2">Try searching by brand, name, or specs</p>
              </div>
            )}
          </div>

          {/* Quick Filters */}
          <div className="p-4 border-t border-border bg-muted/50">
            <p className="text-xs text-muted-foreground mb-2">Quick searches:</p>
            <div className="flex flex-wrap gap-2">
              {['Gaming', 'Student', 'HP', 'Dell', 'MacBook'].map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="text-sm bg-card text-card-foreground px-3 py-1 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
