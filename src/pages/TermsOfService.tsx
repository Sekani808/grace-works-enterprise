import { ArrowLeft, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { businessConfig } from '@/config/business';

const TermsOfService = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-10 h-10 text-accent" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Terms of Service</h1>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-muted-foreground mb-8">
              Last updated: January 2025
            </p>

            <div className="space-y-8 text-muted-foreground">
              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using {businessConfig.name}'s website and services, you agree to be bound 
                  by these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">2. Products and Pricing</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All prices are displayed in Malawian Kwacha (MWK)</li>
                  <li>Prices are subject to change without prior notice</li>
                  <li>Product availability is not guaranteed until order confirmation</li>
                  <li>Images are for illustration purposes; actual products may vary slightly</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">3. Product Conditions</h2>
                <p>We sell laptops in various conditions:</p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li><strong>Refurbished:</strong> Professionally restored, tested, with 6-month warranty</li>
                  <li><strong>Used - Excellent:</strong> Minimal wear, fully functional, 3-month warranty</li>
                  <li><strong>Used - Good:</strong> Normal wear, fully functional, 3-month warranty</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">4. Ordering Process</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Orders are placed via WhatsApp for personalized service</li>
                  <li>Order confirmation will be sent via WhatsApp</li>
                  <li>Payment is required before delivery or at pickup</li>
                  <li>We accept mobile money (Airtel Money, TNM Mpamba) and bank transfers</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">5. Delivery</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Delivery available to {businessConfig.locations.join(', ')}</li>
                  <li>Free delivery for orders above {`MK ${businessConfig.delivery.freeAbove.toLocaleString()}`}</li>
                  <li>Standard delivery: {businessConfig.delivery.standardDays}</li>
                  <li>Express delivery available for urgent orders</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">6. Warranty</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Refurbished laptops: {businessConfig.warranty.refurbished} warranty</li>
                  <li>Used laptops: {businessConfig.warranty.used} warranty</li>
                  <li>Warranty covers manufacturing defects only</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">7. Contact Us</h2>
                <p>For any questions regarding these terms:</p>
                <ul className="list-none mt-3 space-y-2">
                  <li>📧 Email: {businessConfig.email}</li>
                  <li>📱 WhatsApp: {businessConfig.whatsapp.displayNumber}</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default TermsOfService;
