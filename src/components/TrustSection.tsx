import { Shield, Award, HeadphonesIcon, RefreshCw, ThumbsUp, Clock } from 'lucide-react';

const TrustSection = () => {
  const trustFeatures = [
    {
      icon: Shield,
      title: 'Quality Tested',
      description: 'Every laptop undergoes 25+ point inspection before sale. No surprises, only reliable devices.',
    },
    {
      icon: Award,
      title: 'Warranty Included',
      description: 'Up to 2 years warranty on new laptops, 3-6 months on used devices. Your purchase is protected.',
    },
    {
      icon: RefreshCw,
      title: '7-Day Returns',
      description: 'Not satisfied? Return within 7 days for a full refund. No questions asked.',
    },
    {
      icon: HeadphonesIcon,
      title: 'WhatsApp Support',
      description: 'Get instant help via WhatsApp. We respond within minutes, not hours.',
    },
    {
      icon: ThumbsUp,
      title: 'Verified Seller',
      description: 'Trusted by 5000+ customers with 4.8★ average rating. Read real reviews.',
    },
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Same-day dispatch for orders before 2 PM. Delivery across India in 3-5 days.',
    },
  ];

  return (
    <section id="trust" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-accent/10 text-accent font-semibold text-sm px-4 py-2 rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Shop with Confidence
          </h2>
          <p className="text-lg text-muted-foreground">
            We're not just selling laptops — we're building trust. Here's why thousands choose GRACE WORKS Enterprise.
          </p>
        </div>

        {/* Trust Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trustFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/50 group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 bg-primary rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '5000+', label: 'Happy Customers' },
              { value: '4.8★', label: 'Average Rating' },
              { value: '3000+', label: 'Laptops Sold' },
              { value: '99%', label: 'Satisfaction Rate' },
            ].map((stat, index) => (
              <div key={index} className="space-y-2">
                <p className="text-3xl md:text-4xl font-bold text-primary-foreground">
                  {stat.value}
                </p>
                <p className="text-primary-foreground/70 text-sm md:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
