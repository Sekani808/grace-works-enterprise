import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, Search, Heart, Sparkles, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { getWhatsAppLink } from '@/config/business';
import SearchBar from './SearchBar';
import Logo from './Logo';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { wishlistCount } = useWishlist();
  const { cartCount } = useCart();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Student', href: '/student-laptops' },
    { name: 'Other items', href: '/gaming-laptops' },
    { name: 'Business', href: '/business-laptops' },
    { name: 'All Laptops', href: '/all-laptops' },
    { name: 'Quiz', href: '/quiz', highlight: true },
  ];

  const whatsappLink = getWhatsAppLink("Hi! I'm interested in your laptops.");

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Logo size="md" />

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium transition-colors relative ${
                    link.highlight
                      ? 'text-accent flex items-center gap-1'
                      : 'text-muted-foreground hover:text-foreground after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full'
                  }`}
                >
                  {link.highlight && <Sparkles className="w-3 h-3" />}
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                aria-label="Search laptops"
              >
                <Search className="w-5 h-5 text-muted-foreground" />
              </button>

              {/* Wishlist Button */}
              <Link
                to="/wishlist"
                className="p-2 rounded-lg hover:bg-muted transition-colors relative"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5 text-muted-foreground" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart Button */}
              <Link
                to="/cart"
                className="p-2 rounded-lg hover:bg-muted transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5 text-muted-foreground" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* CTA Button */}
              <div className="hidden md:block">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <Button variant="whatsapp" size="default" className="gap-2">
                    <Phone className="w-4 h-4" />
                    Contact
                  </Button>
                </a>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden p-2 text-foreground"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t border-border animate-fade-in">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`px-4 py-3 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                      link.highlight
                        ? 'text-accent bg-accent/10'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.highlight && <Sparkles className="w-4 h-4" />}
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/wishlist"
                  className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors flex items-center gap-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Heart className="w-4 h-4" />
                  Wishlist ({wishlistCount})
                </Link>
                <Link
                  to="/cart"
                  className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors flex items-center gap-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Cart ({cartCount})
                </Link>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Button variant="whatsapp" size="lg" className="w-full gap-2">
                    <Phone className="w-4 h-4" />
                    Contact on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Search Modal */}
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Navbar;
