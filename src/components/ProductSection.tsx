import { useState } from 'react';
import ProductCard from './ProductCard';
import { laptops, brands, formatPrice } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';

interface ProductSectionProps {
  title: string;
  subtitle: string;
  category?: 'student' | 'other items' | 'business' | 'all';
  id: string;
}

const ProductSection = ({ title, subtitle, category = 'all', id }: ProductSectionProps) => {
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedCondition, setSelectedCondition] = useState<string>('all');

  const conditions = ['all', 'New', 'Refurbished', 'Used - Excellent', 'Used - Good'];

  const filteredLaptops = laptops.filter((laptop) => {
    const matchesCategory = category === 'all' || laptop.category === category;
    const matchesBrand = selectedBrand === 'all' || laptop.brand === selectedBrand;
    const matchesCondition = selectedCondition === 'all' || laptop.condition === selectedCondition;
    return matchesCategory && matchesBrand && matchesCondition;
  });

  return (
    <section id={id} className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {subtitle}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filter:</span>
          </div>
          
          {/* Brand Filter */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedBrand === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedBrand('all')}
            >
              All Brands
            </Button>
            {brands.map((brand) => (
              <Button
                key={brand}
                variant={selectedBrand === brand ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedBrand(brand)}
              >
                {brand}
              </Button>
            ))}
          </div>
        </div>

        {/* Condition Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {conditions.map((condition) => (
            <Button
              key={condition}
              variant={selectedCondition === condition ? 'accent' : 'secondary'}
              size="sm"
              onClick={() => setSelectedCondition(condition)}
            >
              {condition === 'all' ? 'All Conditions' : condition}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredLaptops.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredLaptops.map((laptop, index) => (
              <div
                key={laptop.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard laptop={laptop} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              No laptops found matching your filters. Try adjusting your selection.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
