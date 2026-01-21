import { ArrowLeft, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { businessConfig } from '@/config/business';

const RefundPolicy = () => {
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
            <RotateCcw className="w-10 h-10 text-accent" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Refund & Return Policy</h1>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-muted-foreground mb-8">
              Last updated: January 2026
            </p>

            <div className="bg-accent/10 border border-accent/20 rounded-xl p-6 mb-8">
              <p className="text-accent font-semibold text-lg">
                ✨ {businessConfig.returnDays}-Day Return Guarantee
              </p>
              <p className="text-muted-foreground mt-2">
                We want you to be completely satisfied with your purchase. If you're not happy, 
                you can return the product within {businessConfig.returnDays} days.
              </p>
            </div>

            <div className="space-y-8 text-muted-foreground">
              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">1. Return Eligibility</h2>
                <p>To be eligible for a return, your item must:</p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>Be returned within {businessConfig.returnDays} days of delivery</li>
                  <li>Be in original condition with all accessories</li>
                  <li>Have all original packaging intact</li>
                  <li>Include proof of purchase (WhatsApp order confirmation)</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">2. Non-Returnable Items</h2>
                <p>The following are not eligible for return:</p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>Products with physical damage caused by the customer</li>
                  <li>Items with missing accessories or packaging</li>
                  <li>Software-related issues (we offer free support instead)</li>
                  <li>Products returned after {businessConfig.returnDays} days</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">3. Refund Process</h2>
                <ol className="list-decimal pl-6 space-y-3">
                  <li>
                    <strong>Contact Us:</strong> WhatsApp us at {businessConfig.whatsapp.displayNumber} with your order details
                  </li>
                  <li>
                    <strong>Return Approval:</strong> We'll review your request within 24 hours
                  </li>
                  <li>
                    <strong>Return Shipping:</strong> Drop off the item at our location or arrange pickup
                  </li>
                  <li>
                    <strong>Inspection:</strong> We'll inspect the item within 2 business days
                  </li>
                  <li>
                    <strong>Refund:</strong> Refund processed within 3-5 business days after approval
                  </li>
                </ol>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">4. Refund Methods</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Mobile Money (Airtel Money, TNM Mpamba)</li>
                  <li>Bank transfer to your account</li>
                  <li>Store credit (valid for 6 months)</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">5. Exchanges</h2>
                <p>
                  We do not offer exchanges for a different product of equal or greater value.
                </p>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">6. Warranty Claims</h2>
                <p>
                  Warranty claims are handled separately from returns. If your laptop develops 
                  a fault covered by warranty, contact us for repair or replacement options.
                </p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>New laptops: {businessConfig.warranty.new}</li>
                  <li>Refurbished: {businessConfig.warranty.refurbished}</li>
                  <li>Used: {businessConfig.warranty.used}</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-xl shadow-card">
                <h2 className="text-xl font-semibold text-foreground mb-4">7. Contact Us</h2>
                <p>For returns, refunds, or any questions:</p>
                <ul className="list-none mt-3 space-y-2">
                  <li>📱 WhatsApp: {businessConfig.whatsapp.displayNumber}</li>
                  <li>📧 Email: {businessConfig.email}</li>
                  <li>📍 Visit us: {businessConfig.locations.join(', ')}</li>
                  <li>🕐 Hours: {businessConfig.businessHours.weekdays} (Mon-Fri)</li>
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

export default RefundPolicy;
