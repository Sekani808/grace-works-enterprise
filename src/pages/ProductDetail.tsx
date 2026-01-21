import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowLeft,
  MessageCircle,
  Cpu,
  HardDrive,
  Monitor,
  Zap,
  Usb,
  Shield,
  Truck,
  Check,
  GitCompare,
  Heart,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { laptops, formatPrice } from '@/data/products';
import { getProductWhatsAppLink } from '@/config/business';
import ProductCard from '@/components/ProductCard';
import { useCompare } from '@/context/CompareContext';
import { useWishlist } from '@/context/WishlistContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const laptop = laptops.find((l) => l.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  if (!laptop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Laptop not found</h1>
          <Link to="/">
            <Button>Go back home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const discount = laptop.originalPrice
    ? Math.round(((laptop.originalPrice - laptop.price) / laptop.originalPrice) * 100)
    : 0;

  const whatsappLink = getProductWhatsAppLink(laptop.name, formatPrice(laptop.price), laptop.condition);

  const relatedLaptops = laptops
    .filter((l) => l.id !== laptop.id && (l.category === laptop.category || l.brand === laptop.brand))
    .slice(0, 4);

  const images = laptop.images || [laptop.image];

  const conditionColors: Record<string, string> = {
    'New': 'bg-success text-success-foreground',
    'Refurbished': 'bg-accent text-accent-foreground',
    'Used - Excellent': 'bg-warning text-warning-foreground',
    'Used - Good': 'bg-muted text-muted-foreground',
  };

  const inCompare = isInCompare(laptop.id);
  const inWishlist = isInWishlist(laptop.id);

  const handleCompareToggle = () => {
    if (inCompare) {
      removeFromCompare(laptop.id);
    } else {
      addToCompare(laptop);
    }
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(laptop.id);
    } else {
      addToWishlist(laptop.id);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Link
              to="/all-laptops"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all laptops
            </Link>
          </div>

          {/* Product Content */}
          <div className="grid lg:grid-cols-2 gap-10 mb-16">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative bg-card rounded-2xl overflow-hidden shadow-card">
                <img
                  src={images[selectedImage]}
                  alt={laptop.name}
                  className="w-full aspect-[4/3] object-cover transition-opacity duration-300"
                />
                {laptop.badge && (
                  <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground text-sm">
                    {laptop.badge}
                  </Badge>
                )}
                {discount > 0 && (
                  <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground text-sm">
                    -{discount}% OFF
                  </Badge>
                )}
                {/* Navigation arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImage(prev => prev === 0 ? images.length - 1 : prev - 1)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors shadow-md"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setSelectedImage(prev => prev === images.length - 1 ? 0 : prev + 1)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors shadow-md"
                    >
                      <ArrowLeft className="w-5 h-5 rotate-180" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index ? 'border-accent ring-2 ring-accent/30' : 'border-transparent hover:border-muted-foreground/30'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${laptop.name} view ${index + 1}`}
                        className="w-20 h-16 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Brand & Title */}
              <div>
                <p className="text-accent font-semibold uppercase tracking-wider mb-1">
                  {laptop.brand}
                </p>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                  {laptop.name}
                </h1>
                <Badge className={conditionColors[laptop.condition]}>
                  {laptop.condition}
                </Badge>
              </div>

              {/* Price */}
              <div className="space-y-1">
                {laptop.originalPrice && (
                  <p className="text-lg text-muted-foreground line-through">
                    {formatPrice(laptop.originalPrice)}
                  </p>
                )}
                <p className="text-4xl font-bold text-foreground">
                  {formatPrice(laptop.price)}
                </p>
                <p className="text-success text-sm font-medium">EMI options available</p>
              </div>

              {/* Stock */}
              {laptop.inStock <= 3 && (
                <div className="bg-destructive/10 text-destructive px-4 py-2 rounded-lg inline-flex items-center gap-2">
                  <span className="font-semibold">Only {laptop.inStock} left in stock!</span>
                </div>
              )}

              {/* Description */}
              {laptop.description && (
                <p className="text-muted-foreground leading-relaxed">
                  {laptop.description}
                </p>
              )}

              {/* Quick Specs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 bg-muted rounded-xl p-3">
                  <Cpu className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs text-muted-foreground">Processor</p>
                    <p className="text-sm font-medium text-foreground">{laptop.processor}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-muted rounded-xl p-3">
                  <Zap className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs text-muted-foreground">RAM</p>
                    <p className="text-sm font-medium text-foreground">{laptop.ram}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-muted rounded-xl p-3">
                  <HardDrive className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs text-muted-foreground">Storage</p>
                    <p className="text-sm font-medium text-foreground">{laptop.storage}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-muted rounded-xl p-3">
                  <Monitor className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs text-muted-foreground">Display</p>
                    <p className="text-sm font-medium text-foreground">{laptop.screenSize}</p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="font-semibold text-foreground mb-3">Included Features</h3>
                <div className="flex flex-wrap gap-2">
                  {laptop.features.map((feature, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 bg-success/10 text-success text-sm px-3 py-1 rounded-full"
                    >
                      <Check className="w-3 h-3" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button variant="whatsapp" size="xl" className="w-full">
                    <MessageCircle className="w-6 h-6" />
                    Buy on WhatsApp
                  </Button>
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={inWishlist ? 'destructive' : 'outline'}
                    size="lg"
                    onClick={handleWishlistToggle}
                  >
                    <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                    {inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
                  </Button>
                  <Button
                    variant={inCompare ? 'default' : 'outline'}
                    size="lg"
                    onClick={handleCompareToggle}
                  >
                    <GitCompare className="w-5 h-5" />
                    {inCompare ? 'In Compare' : 'Compare'}
                  </Button>
                </div>
              </div>

              {/* Trust Signals */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-accent" />
                  <span className="text-sm text-muted-foreground">Warranty Included</span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-accent" />
                  <span className="text-sm text-muted-foreground">Fast Delivery</span>
                </div>
              </div>
            </div>
          </div>

          {/* Full Specifications */}
          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card mb-16">
            <h2 className="text-2xl font-bold text-card-foreground mb-6">
              Full Specifications
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Brand</span>
                  <span className="font-medium text-card-foreground">{laptop.brand}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Processor</span>
                  <span className="font-medium text-card-foreground">{laptop.processor}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">RAM</span>
                  <span className="font-medium text-card-foreground">{laptop.ram}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Storage</span>
                  <span className="font-medium text-card-foreground">{laptop.storage}</span>
                </div>
                {laptop.graphics && (
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Graphics</span>
                    <span className="font-medium text-card-foreground">{laptop.graphics}</span>
                  </div>
                )}
              </div>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Display</span>
                  <span className="font-medium text-card-foreground">{laptop.screenSize}</span>
                </div>
                {laptop.battery && (
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Battery Life</span>
                    <span className="font-medium text-card-foreground">{laptop.battery}</span>
                  </div>
                )}
                {laptop.weight && (
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Weight</span>
                    <span className="font-medium text-card-foreground">{laptop.weight}</span>
                  </div>
                )}
                {laptop.os && (
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Operating System</span>
                    <span className="font-medium text-card-foreground">{laptop.os}</span>
                  </div>
                )}
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Condition</span>
                  <span className="font-medium text-card-foreground">{laptop.condition}</span>
                </div>
              </div>
            </div>

            {/* Ports */}
            {laptop.ports && laptop.ports.length > 0 && (
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Usb className="w-5 h-5 text-accent" />
                  <span className="font-semibold text-card-foreground">Ports & Connectivity</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {laptop.ports.map((port, index) => (
                    <span
                      key={index}
                      className="bg-muted text-muted-foreground text-sm px-3 py-1 rounded-full"
                    >
                      {port}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Related Products */}
          {relatedLaptops.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">
                You May Also Like
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedLaptops.map((relatedLaptop) => (
                  <ProductCard key={relatedLaptop.id} laptop={relatedLaptop} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default ProductDetail;
