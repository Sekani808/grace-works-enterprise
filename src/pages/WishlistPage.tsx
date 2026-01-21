import { Link } from 'react-router-dom';
import { Heart, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/context/WishlistContext';
import { laptops, formatPrice } from '@/data/products';
import { getProductWhatsAppLink } from '@/config/business';
import ProductCard from '@/components/ProductCard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const WishlistPage = () => {
  const { wishlist, clearWishlist } = useWishlist();
  
  const wishlistLaptops = laptops.filter(l => wishlist.includes(l.id));

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to store
              </Link>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <Heart className="w-8 h-8 text-destructive fill-destructive" />
                My Wishlist
              </h1>
              <p className="text-muted-foreground mt-1">
                {wishlistLaptops.length} {wishlistLaptops.length === 1 ? 'laptop' : 'laptops'} saved
              </p>
            </div>

            {wishlistLaptops.length > 0 && (
              <Button variant="outline" onClick={clearWishlist}>
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>

          {/* Wishlist Content */}
          {wishlistLaptops.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {wishlistLaptops.map((laptop, index) => (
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
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Your wishlist is empty
              </h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Save laptops and items you are interested in by clicking the heart icon on any product.
              </p>
              <Link to="/#products">
                <Button variant="default" size="lg">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Browse Laptops
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default WishlistPage;
