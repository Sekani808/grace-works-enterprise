import { useEffect } from 'react';
import { GraduationCap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CompareBar from '@/components/CompareBar';
import CompareModal from '@/components/CompareModal';
import ProductCard from '@/components/ProductCard';
import { laptops } from '@/data/products';

const StudentLaptops = () => {
  const studentLaptops = laptops.filter(l => l.category === 'student');

  useEffect(() => {
    document.title = 'Student Laptops | Affordable Laptops for School & University | GRACE WORKS Enterprises';
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-600 font-semibold text-sm px-4 py-2 rounded-full mb-4">
              <GraduationCap className="w-4 h-4" />
              Student Laptops
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Best Laptops for Students
            </h1>
            <p className="text-lg text-muted-foreground">
              Affordable, reliable laptops perfect for school, college, and remote learning. 
              Get the best performance for your studies without breaking the bank.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {studentLaptops.map((laptop, index) => (
              <div
                key={laptop.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <ProductCard laptop={laptop} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
      <CompareBar />
      <CompareModal />
    </main>
  );
};

export default StudentLaptops;
