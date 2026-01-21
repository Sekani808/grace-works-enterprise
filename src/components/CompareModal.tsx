import { X, MessageCircle, Check, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCompare } from '@/context/CompareContext';
import { formatPrice } from '@/data/products';

const CompareModal = () => {
  const { compareList, isCompareOpen, setIsCompareOpen, removeFromCompare } = useCompare();

  if (!isCompareOpen) return null;

  const whatsappNumber = '1234567890';

  const specs = [
    { key: 'condition', label: 'Condition' },
    { key: 'processor', label: 'Processor' },
    { key: 'ram', label: 'RAM' },
    { key: 'storage', label: 'Storage' },
    { key: 'graphics', label: 'Graphics' },
    { key: 'screenSize', label: 'Screen' },
    { key: 'battery', label: 'Battery' },
    { key: 'weight', label: 'Weight' },
    { key: 'os', label: 'OS' },
  ];

  const getWhatsAppLink = (laptopName: string, price: number) => {
    const message = `Hi! I'm interested in buying the ${laptopName} for ${formatPrice(price)}. Is it available?`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-foreground/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-card rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-xl font-bold text-card-foreground">Compare Laptops</h2>
          <button
            onClick={() => setIsCompareOpen(false)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-x-auto overflow-y-auto max-h-[calc(90vh-80px)]">
          <table className="w-full min-w-[600px]">
            {/* Product Headers */}
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 text-left text-sm font-medium text-muted-foreground w-32">
                  Specification
                </th>
                {compareList.map((laptop) => (
                  <th key={laptop.id} className="p-4 text-center">
                    <div className="space-y-3">
                      <button
                        onClick={() => removeFromCompare(laptop.id)}
                        className="absolute top-2 right-2 p-1 hover:bg-destructive/20 rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <img
                        src={laptop.image}
                        alt={laptop.name}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <div>
                        <p className="text-xs text-accent font-medium">{laptop.brand}</p>
                        <p className="font-bold text-card-foreground">{laptop.name}</p>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {/* Price Row */}
              <tr className="border-b border-border bg-muted/30">
                <td className="p-4 font-medium text-muted-foreground">Price</td>
                {compareList.map((laptop) => (
                  <td key={laptop.id} className="p-4 text-center">
                    <div className="space-y-1">
                      {laptop.originalPrice && (
                        <p className="text-sm text-muted-foreground line-through">
                          {formatPrice(laptop.originalPrice)}
                        </p>
                      )}
                      <p className="text-xl font-bold text-accent">
                        {formatPrice(laptop.price)}
                      </p>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Spec Rows */}
              {specs.map((spec) => (
                <tr key={spec.key} className="border-b border-border">
                  <td className="p-4 font-medium text-muted-foreground">{spec.label}</td>
                  {compareList.map((laptop) => (
                    <td key={laptop.id} className="p-4 text-center text-card-foreground">
                      {laptop[spec.key as keyof typeof laptop] ? (
                        <span>{String(laptop[spec.key as keyof typeof laptop])}</span>
                      ) : (
                        <Minus className="w-4 h-4 mx-auto text-muted-foreground/50" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}

              {/* Features Row */}
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">Features</td>
                {compareList.map((laptop) => (
                  <td key={laptop.id} className="p-4">
                    <div className="space-y-2">
                      {laptop.features.map((feature, i) => (
                        <div key={i} className="flex items-center justify-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-success" />
                          <span className="text-card-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Stock Row */}
              <tr className="border-b border-border bg-muted/30">
                <td className="p-4 font-medium text-muted-foreground">In Stock</td>
                {compareList.map((laptop) => (
                  <td key={laptop.id} className="p-4 text-center">
                    <span
                      className={`font-semibold ${
                        laptop.inStock <= 3 ? 'text-destructive' : 'text-success'
                      }`}
                    >
                      {laptop.inStock} units
                    </span>
                  </td>
                ))}
              </tr>

              {/* CTA Row */}
              <tr>
                <td className="p-4"></td>
                {compareList.map((laptop) => (
                  <td key={laptop.id} className="p-4">
                    <a
                      href={getWhatsAppLink(laptop.name, laptop.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="whatsapp" size="lg" className="w-full">
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Buy on WhatsApp
                      </Button>
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompareModal;
