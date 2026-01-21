import { MessageCircle } from 'lucide-react';
import { businessConfig, getWhatsAppLink } from '@/config/business';

const WhatsAppButton = () => {
  const whatsappLink = getWhatsAppLink("Hi! I'm interested in your laptops. Can you help me find the right one?");

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      <div className="relative">
        {/* Pulse Animation */}
        <div className="absolute inset-0 bg-whatsapp rounded-full animate-ping opacity-25" />
        
        {/* Button */}
        <div className="relative w-16 h-16 bg-whatsapp-gradient rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer">
          <MessageCircle className="w-8 h-8 text-whatsapp-foreground fill-current" />
        </div>

        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-card text-card-foreground px-4 py-2 rounded-lg shadow-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chat with us!
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-2 h-2 bg-card rotate-45" />
        </div>
      </div>
    </a>
  );
};

export default WhatsAppButton;
