import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/products';

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-success/10 text-success font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <Star className="w-4 h-4 fill-current" />
            Customer Reviews
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Real reviews from real customers across Malawi. Join thousands of happy laptop owners!
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/50 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="w-8 h-8 text-accent/30" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < testimonial.rating
                        ? 'text-warning fill-warning'
                        : 'text-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-card-foreground mb-4 leading-relaxed">
                "{testimonial.review}"
              </p>

              {/* Product Badge */}
              <div className="mb-4">
                <span className="text-xs bg-accent/10 text-accent font-medium px-3 py-1 rounded-full">
                  Purchased: {testimonial.product}
                </span>
              </div>

              {/* Customer Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location} • {testimonial.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-6 bg-card rounded-full px-8 py-4 shadow-card">
            <div className="flex items-center gap-2">
              <Star className="w-6 h-6 text-warning fill-warning" />
              <span className="text-2xl font-bold text-card-foreground">4.8</span>
              <span className="text-muted-foreground">/ 5</span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-muted-foreground">
              Based on <span className="font-semibold text-card-foreground">500+</span> reviews
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
