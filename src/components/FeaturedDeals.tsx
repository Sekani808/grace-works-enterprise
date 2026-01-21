import { Link } from 'react-router-dom';
import { Sparkles, GraduationCap, Monitor, Briefcase, ArrowRight } from 'lucide-react';
import { laptops } from '@/data/products';
import ProductCard from './ProductCard';
import { Button } from './ui/button';

const FeaturedDeals = () => {
  const studentLaptops = laptops.filter(l => l.category === 'student').slice(0, 2);
  const gamingLaptops = laptops.filter(l => l.category === 'other items').slice(0, 2);

  const categories = [
    {
      id: 'student',
      icon: GraduationCap,
      title: 'Student Laptops',
      subtitle: 'Affordable, reliable laptops perfect for school, college & remote learning',
      laptops: studentLaptops,
      color: 'bg-blue-500',
      link: '/student-laptops',
    },
    {
      id: 'other items',
      icon: Monitor,
      title: 'Other items',
      subtitle: 'Essential accessories and peripherals for your setup.',
      laptops: gamingLaptops,
      color: 'bg-purple-500',
      link: '/gaming-laptops',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            Featured Deals
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Hot Picks for Every Need
          </h2>
          <p className="text-lg text-muted-foreground">
            Handpicked laptops with the best value. Limited stock at these prices!
          </p>
        </div>

        {/* Category Sections */}
        <div className="space-y-16">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="scroll-mt-24 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Category Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{category.title}</h3>
                    <p className="text-muted-foreground">{category.subtitle}</p>
                  </div>
                </div>
                <Link
                  to={category.link}
                  className="text-accent font-semibold hover:underline inline-flex items-center gap-1"
                >
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Products Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
                {category.laptops.map((laptop) => (
                  <ProductCard key={laptop.id} laptop={laptop} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Business Laptops Banner */}
        <div className="mt-16 bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Briefcase className="w-8 h-8 text-accent" />
            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground">
              Need Business Laptops?
            </h3>
          </div>
          <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
            Premium refurbished Dell Latitude, HP EliteBook, and Lenovo ThinkPad at unbeatable prices.
          </p>
          <Link to="/business-laptops">
            <Button variant="hero" size="lg" className="bg-accent hover:bg-accent/90">
              Browse Business Laptops
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Quiz CTA */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground mb-4">Not sure which laptop is right for you?</p>
          <Link to="/quiz">
            <Button variant="outline" size="lg" className="gap-2">
              <Sparkles className="w-4 h-4" />
              Take Our Laptop Quiz
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDeals;
