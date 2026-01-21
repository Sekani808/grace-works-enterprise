import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedDeals from '@/components/FeaturedDeals';
import TrustSection from '@/components/TrustSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CompareBar from '@/components/CompareBar';
import CompareModal from '@/components/CompareModal';
import { businessConfig } from '@/config/business';

const Index = () => {
  useEffect(() => {
    // Update page title and meta for SEO
    document.title = `${businessConfig.name} - Buy Refurbished, Certified Used Laptops, Desktop Monitors & Accessories at Best Prices in Malawi`;
    
    // Update meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', `Shop Student laptops,  Professional laptops, and Desktop Monitors from HP, Dell, Lenovo, SONY & Acer. Buy on WhatsApp at ${businessConfig.name}!`);
    }
  }, []);

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Featured Deals - Student & Gaming (Limited showcase) */}
      <FeaturedDeals />

      {/* Trust Section */}
      <TrustSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />

      {/* Compare Feature */}
      <CompareBar />
      <CompareModal />
    </main>
  );
};

export default Index;
