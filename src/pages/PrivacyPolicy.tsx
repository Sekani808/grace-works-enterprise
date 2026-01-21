import { ArrowLeft, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { businessConfig } from '@/config/business';

const PrivacyPolicy = () => {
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
            <Shield className="w-10 h-10 text-accent" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Privacy Policy</h1>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-muted-foreground mb-8">
              Last updated: January 2026
            </p>

            <div className="space-y-8 text-muted-foreground">
              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">1. Information We Collect</h2>
                <p>At {businessConfig.name}, we collect information you provide directly:</p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>Name and contact information when you inquire about products</li>
                  <li>WhatsApp number for communication purposes</li>
                  <li>Delivery address when you make a purchase</li>
                  <li>Product preferences based on your interactions</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">2. How We Use Your Information</h2>
                <p>We use your information to:</p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>Process and fulfill your orders</li>
                  <li>Communicate about products, orders, and promotions</li>
                  <li>Improve our services and customer experience</li>
                  <li>Respond to your inquiries and provide support</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">3. Information Sharing</h2>
                <p>
                  We do not sell, trade, or rent your personal information to third parties. 
                  We may share information with delivery partners solely to fulfill your orders.
                </p>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">4. Data Security</h2>
                <p>
                  We implement appropriate security measures to protect your personal information. 
                  However, no method of transmission over the internet is 100% secure.
                </p>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">5. Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>Access your personal data</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Opt-out of marketing communications</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">6. Contact Us</h2>
                <p>
                  If you have questions about this Privacy Policy, please contact us:
                </p>
                <ul className="list-none mt-3 space-y-2">
                  <li>📧 Email: {businessConfig.email}</li>
                  <li>📱 WhatsApp: {businessConfig.whatsapp.displayNumber}</li>
                  <li>📍 Location: {businessConfig.locations.join(', ')}</li>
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

export default PrivacyPolicy;
