import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, Sparkles, ShoppingCart } from 'lucide-react';
import { businessConfig, getWhatsAppLink } from '@/config/business';
import Logo from './Logo';

const Footer = () => {
  const quickLinks = [
    { name: 'Student Laptops', href: '/student-laptops' },
    { name: 'Other items', href: '/gaming-laptops' },
    { name: 'Business Laptops', href: '/business-laptops' },
    { name: 'All Laptops', href: '/all-laptops' },
    { name: 'Laptop Quiz', href: '/quiz', icon: Sparkles },
    { name: 'My Wishlist', href: '/wishlist' },
    { name: 'My Cart', href: '/cart', icon: ShoppingCart },
  ];

  const brands = ['HP', 'Dell', 'Lenovo', 'COMPAQ', 'SONY', 'Acer', 'TOSHIBA', 'SONY', 'Gateway'];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-5">
            <Logo size="md" />
            <p className="text-primary-foreground/70 text-sm leading-relaxed mt-4">
              {businessConfig.tagline}. Quality devices for students, gamers, and professionals.
            </p>
            <div className="flex gap-4">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-whatsapp flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-whatsapp-foreground" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm flex items-center gap-2"
                  >
                    {link.icon && <link.icon className="w-3 h-3" />}
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h3 className="font-bold text-lg mb-5">Top Brands</h3>
            <ul className="space-y-3">
              {brands.map((brand) => (
                <li key={brand}>
                  <Link
                    to="/all-laptops"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {brand} Laptops
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <Phone className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="text-primary-foreground/70">WhatsApp / Call</p>
                  <a href={`tel:+${businessConfig.whatsapp.number}`} className="hover:text-accent transition-colors">
                    {businessConfig.whatsapp.displayNumber}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="text-primary-foreground/70">Email</p>
                  <a href={`mailto:${businessConfig.email}`} className="hover:text-accent transition-colors">
                    {businessConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="text-primary-foreground/70">Location</p>
                  <p>{businessConfig.locations.join(', ')}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>© 2025 {businessConfig.name} Malawi. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <Link to="/privacy-policy" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="hover:text-primary-foreground transition-colors">Terms of Service</Link>
              <Link to="/refund-policy" className="hover:text-primary-foreground transition-colors">Refund Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
