import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Truck, Award, CheckCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/data/products';
import { businessConfig } from '@/config/business';
import Logo from './Logo';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] bg-hero-gradient overflow-hidden pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-foreground/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-6">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 text-primary-foreground text-sm animate-fade-in">
              <Award className="w-4 h-4 text-warning" />
              <span>Trusted by 5000+ Happy Customers</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Premium Laptops at{' '}
              <span className="relative">
                <span className="relative z-10">Unbeatable</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-accent/30 -z-0" />
              </span>{' '}
              Prices
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Certified refurbished and used laptops for students and professionals. 
              From HP, Dell, Lenovo, SONY, TOSHIBA & COMPAQ — all tested and verified.
            </p>

            {/* Features List */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-primary-foreground/90 text-sm animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                Quality Tested
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                Warranty Included
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                Best Price Guarantee
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Link to="/all-laptops">
                <Button variant="hero" size="xl" className="w-full sm:w-auto bg-accent hover:bg-accent/90">
                  Browse Laptops
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/quiz">
                <Button variant="hero-outline" size="xl" className="w-full sm:w-auto">
                  <Sparkles className="w-5 h-5" />
                  Take Quiz
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Content - Stats/Trust Signals */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative bg-gradient-to-br from-primary-foreground/10 to-transparent rounded-3xl p-8 backdrop-blur-sm border border-primary-foreground/10">
                <img
                  src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop"
                  alt="Premium Laptop"
                  className="w-full rounded-2xl shadow-2xl animate-float"
                />
                
                {/* Floating Badge - Price */}
                <div className="absolute -left-4 top-1/4 bg-card rounded-xl shadow-xl p-4 animate-bounce-soft">
                  <p className="text-xs text-muted-foreground">Starting from</p>
                  <p className="text-2xl font-bold text-accent">{formatPrice(289990)}</p>
                </div>

                {/* Floating Badge - Stock */}
                <div className="absolute -right-4 bottom-1/4 bg-warning text-warning-foreground rounded-xl shadow-xl px-4 py-2 font-semibold text-sm">
                  🔥 Limited Stock
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          {[
            { icon: Shield, label: 'Verified Seller', desc: '100% Genuine' },
            { icon: Truck, label: 'Fast Delivery', desc: businessConfig.locations.slice(0, 2).join(', ') },
            { icon: Award, label: 'Warranty', desc: `Up to ${businessConfig.warranty.new}` },
            { icon: CheckCircle, label: 'Tested', desc: 'Quality Assured' },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-4 border border-primary-foreground/10"
            >
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <item.icon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-primary-foreground text-sm">{item.label}</p>
                <p className="text-xs text-primary-foreground/70">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
