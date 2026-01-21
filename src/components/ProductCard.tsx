import { Link } from 'react-router-dom';
import { MessageCircle, Cpu, HardDrive, Monitor, Zap, Clock, GitCompare, Check, Heart, ShoppingCart, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Laptop } from '@/data/products';
import { formatPrice } from '@/data/products';
import { getProductWhatsAppLink } from '@/config/business';
import { useCompare } from '@/context/CompareContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  laptop: Laptop;
}

const ProductCard = ({ laptop }: ProductCardProps) => {
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart, removeFromCart, isInCart, getQuantity, updateQuantity } = useCart();
  
  const discount = laptop.originalPrice
    ? Math.round(((laptop.originalPrice - laptop.price) / laptop.originalPrice) * 100)
    : 0;

  const whatsappLink = getProductWhatsAppLink(laptop.name, formatPrice(laptop.price), laptop.condition);

  const conditionColors: Record<string, string> = {
    'New': 'bg-success text-success-foreground',
    'Refurbished': 'bg-accent text-accent-foreground',
    'Used - Excellent': 'bg-warning text-warning-foreground',
    'Used - Good': 'bg-muted text-muted-foreground',
  };

  const inCompare = isInCompare(laptop.id);
  const inWishlist = isInWishlist(laptop.id);
  const inCart = isInCart(laptop.id);
  const quantity = getQuantity(laptop.id);

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(laptop.id);
    } else {
      addToCompare(laptop);
    }
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(laptop.id);
    } else {
      addToWishlist(laptop.id);
    }
  };

  const handleCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCart) {
      removeFromCart(laptop.id);
    } else {
      addToCart(laptop.id);
    }
  };

  const handleQuantityChange = (e: React.MouseEvent, delta: number) => {
    e.preventDefault();
    e.stopPropagation();
    updateQuantity(laptop.id, quantity + delta);
  };

  return (
    <article className="group bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden border border-border/50 hover:border-accent/30">
      {/* Image Section */}
      <Link to={`/product/${laptop.id}`} className="block relative overflow-hidden">
        <img
          src={laptop.image}
          alt={`${laptop.name} - ${laptop.category} laptop`}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {laptop.badge && (
            <Badge className="bg-accent text-accent-foreground font-semibold shadow-md">
              {laptop.badge}
            </Badge>
          )}
          <Badge className={conditionColors[laptop.condition]}>
            {laptop.condition}
          </Badge>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {/* Wishlist Button */}
          <button
            onClick={handleWishlistClick}
            className={`p-2 rounded-full transition-all shadow-md ${
              inWishlist
                ? 'bg-destructive text-destructive-foreground'
                : 'bg-card/90 text-card-foreground hover:bg-destructive hover:text-destructive-foreground'
            }`}
            title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
          </button>

          {/* Compare Button */}
          <button
            onClick={handleCompareClick}
            className={`p-2 rounded-full transition-all shadow-md ${
              inCompare
                ? 'bg-accent text-accent-foreground'
                : 'bg-card/90 text-card-foreground hover:bg-accent hover:text-accent-foreground'
            }`}
            title={inCompare ? 'Remove from compare' : 'Add to compare'}
          >
            {inCompare ? (
              <Check className="w-4 h-4" />
            ) : (
              <GitCompare className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Stock Warning */}
        {laptop.inStock <= 3 && (
          <div className="absolute bottom-3 left-3 bg-destructive text-destructive-foreground text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 animate-pulse-soft">
            <Clock className="w-3 h-3" />
            Only {laptop.inStock} left!
          </div>
        )}

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute bottom-3 right-3 bg-destructive text-destructive-foreground font-bold px-3 py-1 rounded-lg text-sm shadow-lg">
            -{discount}%
          </div>
        )}
      </Link>

      {/* Content Section */}
      <div className="p-5 space-y-4">
        {/* Brand & Name */}
        <Link to={`/product/${laptop.id}`}>
          <div>
            <p className="text-xs font-semibold text-accent uppercase tracking-wider">{laptop.brand}</p>
            <h3 className="text-lg font-bold text-card-foreground mt-1 line-clamp-1 group-hover:text-accent transition-colors">
              {laptop.name}
            </h3>
          </div>
        </Link>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Cpu className="w-4 h-4 text-accent" />
            <span className="truncate">{laptop.processor.split(' ').slice(0, 3).join(' ')}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Zap className="w-4 h-4 text-accent" />
            <span>{laptop.ram}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <HardDrive className="w-4 h-4 text-accent" />
            <span>{laptop.storage}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Monitor className="w-4 h-4 text-accent" />
            <span>{laptop.screenSize.split(' ')[0]}</span>
          </div>
        </div>

        {/* Graphics (if gaming) */}
        {laptop.graphics && (
          <div className="bg-muted/50 rounded-lg px-3 py-2 text-sm">
            <span className="text-muted-foreground">Graphics:</span>{' '}
            <span className="font-medium text-card-foreground">{laptop.graphics}</span>
          </div>
        )}

        {/* Features */}
        <div className="flex flex-wrap gap-1">
          {laptop.features.slice(0, 3).map((feature, index) => (
            <span
              key={index}
              className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Price Section */}
        <div className="flex items-end justify-between pt-2 border-t border-border">
          <div>
            {laptop.originalPrice && (
              <p className="text-sm text-muted-foreground line-through">
                {formatPrice(laptop.originalPrice)}
              </p>
            )}
            <p className="text-2xl font-bold text-card-foreground">
              {formatPrice(laptop.price)}
            </p>
          </div>
          <p className="text-xs text-success font-medium">EMI Available</p>
        </div>

        {/* Cart Controls */}
        <div className="flex gap-2">
          {inCart ? (
            <div className="flex-1 flex items-center justify-between bg-muted rounded-lg px-3 py-2">
              <button
                onClick={(e) => handleQuantityChange(e, -1)}
                className="w-8 h-8 rounded-lg bg-card flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-foreground">{quantity}</span>
              <button
                onClick={(e) => handleQuantityChange(e, 1)}
                className="w-8 h-8 rounded-lg bg-card flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Button
              variant="default"
              size="lg"
              className="flex-1 gap-2"
              onClick={handleCartClick}
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </Button>
          )}
        </div>

        {/* WhatsApp CTA */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          onClick={(e) => e.stopPropagation()}
        >
          <Button variant="whatsapp" size="lg" className="w-full gap-2">
            <MessageCircle className="w-5 h-5" />
            Buy on WhatsApp
          </Button>
        </a>
      </div>
    </article>
  );
};

export default ProductCard;
