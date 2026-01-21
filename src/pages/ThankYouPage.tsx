import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const ThankYouPage = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold mb-4">
            Thanks for shopping with us! 🎉
          </h1>

          <p className="text-muted-foreground mb-8">
            Your order has been sent via WhatsApp.  
            Our team will confirm availability and delivery shortly.
          </p>

          <Link to="/">
            <Button size="lg">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default ThankYouPage;
