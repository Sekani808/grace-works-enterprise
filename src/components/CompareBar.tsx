import { X, GitCompare, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCompare } from '@/context/CompareContext';
import { formatPrice } from '@/data/products';

const CompareBar = () => {
  const { compareList, removeFromCompare, clearCompare, setIsCompareOpen } = useCompare();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border shadow-xl animate-fade-in">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Compare Items */}
          <div className="flex items-center gap-4 flex-1 overflow-x-auto">
            <div className="flex items-center gap-2 text-muted-foreground shrink-0">
              <GitCompare className="w-5 h-5" />
              <span className="text-sm font-medium">Compare ({compareList.length}/3)</span>
            </div>

            <div className="flex gap-3">
              {compareList.map((laptop) => (
                <div
                  key={laptop.id}
                  className="flex items-center gap-3 bg-muted rounded-lg p-2 pr-3 shrink-0"
                >
                  <img
                    src={laptop.image}
                    alt={laptop.name}
                    className="w-12 h-10 object-cover rounded"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-card-foreground truncate max-w-32">
                      {laptop.name}
                    </p>
                    <p className="text-xs text-accent">{formatPrice(laptop.price)}</p>
                  </div>
                  <button
                    onClick={() => removeFromCompare(laptop.id)}
                    className="p-1 hover:bg-destructive/20 rounded transition-colors"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearCompare}
              className="text-muted-foreground"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Clear
            </Button>
            <Button
              variant="default"
              size="lg"
              onClick={() => setIsCompareOpen(true)}
              disabled={compareList.length < 2}
            >
              <GitCompare className="w-4 h-4 mr-2" />
              Compare Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompareBar;
