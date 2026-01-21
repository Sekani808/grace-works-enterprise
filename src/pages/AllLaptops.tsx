import { useEffect } from 'react';
import { Package } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CompareBar from '@/components/CompareBar';
import CompareModal from '@/components/CompareModal';
import ProductSection from '@/components/ProductSection';

const AllLaptops = () => {
  useEffect(() => {
    document.title = 'All Laptops | Refurbished Laptops | GRACE WORKS Enterprises';
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-20">
        <ProductSection
          id="all"
          title="All Laptops"
          subtitle="Browse our complete collection of new, refurbished, and certified used laptops. Find the perfect device for your needs and budget."
          category="all"
        />
      </div>

      <Footer />
      <WhatsAppButton />
      <CompareBar />
      <CompareModal />
    </main>
  );
};

export default AllLaptops;
