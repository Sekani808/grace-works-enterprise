// Centralized business configuration - Update these values to change contact info across the entire site

export const businessConfig = {
  // Business Details
  name: "GRACE WORKS Enterprise",
  tagline: 'Your Trusted Laptop Partner in Malawi',
  email: 'msachiseka@gmail.com',
  
  // WhatsApp Configuration
  whatsapp: {
    number: '265980720991', // Format: country code + number (no + or spaces)
    displayNumber: '+265 980 720 991',
  },
  
  // Locations
  locations: ['Lilongwe', 'Blantyre', 'Mzuzu', 'Zomba'],
  primaryLocation: 'Blantyre',
  
  // Social Media (add your handles)
  social: {
    facebook: 'GRACE WORKS Enterprise',
    instagram: '#',
    twitter: '#',
  },
  
  // Business Hours
  businessHours: {
    weekdays: '8:00 AM - 6:00 PM',
    saturday: '9:00 AM - 4:00 PM',
    sunday: 'Closed',
  },
  
  // Delivery Info
  delivery: {
    freeAbove: 600000, // Free delivery above this amount in MWK
    standardDays: '2-5 business days',
    expressAvailable: true,
  },
  
  // Warranty Info
  warranty: {
    new: '1-2 years',
    refurbished: '6 months',
    used: '3 months',
  },
  
  // Return Policy
  returnDays: 7,
};

// Helper functions for WhatsApp links
export const getWhatsAppLink = (message: string = '') => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${businessConfig.whatsapp.number}${message ? `?text=${encodedMessage}` : ''}`;
};

export const getProductWhatsAppLink = (productName: string, price: string, condition: string) => {
  const message = `Hi! I'm interested in buying the ${productName} (${condition}) for ${price}. Is it available?`;
  return getWhatsAppLink(message);
};

export const getQuizResultWhatsAppLink = (laptopNames: string[]) => {
  const message = `Hi! I just took the laptop quiz and I'm interested in: ${laptopNames.join(', ')}. Can you help me choose?`;
  return getWhatsAppLink(message);
};
