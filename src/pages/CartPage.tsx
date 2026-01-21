import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  ArrowLeft,
  Package,
} from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';

import { useCart } from '@/context/CartContext';
import { laptops, formatPrice } from '@/data/products';
import { getWhatsAppLink, businessConfig } from '@/config/business';
import { useNavigate } from 'react-router-dom';




const CartPage = () => {
  const navigate = useNavigate();
  const {
    cart,
    cartItems,
    cartCount,
    totalPrice,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  useEffect(() => {
    document.title = `Cart (${cartCount}) - ${businessConfig.name}`;
  }, [cartCount]);

  /* -------------------------------------------
     WhatsApp Checkout Message (FULL DETAILS)
  -------------------------------------------- */
  const getCheckoutMessage = () => {
    const itemsList = cart.map((item, index) => {
      const laptop = laptops.find(l => l.id === item.laptopId);
      if (!laptop) return '';

      return (
        `*${index + 1}. ${laptop.name}*\n` +
        `Brand: ${laptop.brand}\n` +
        `Category: ${laptop.category}\n` +
        `Condition: ${laptop.condition}\n` +
        `Processor: ${laptop.processor}\n` +
        `RAM: ${laptop.ram}\n` +
        `Storage: ${laptop.storage}\n` +
        (laptop.graphics ? `Graphics: ${laptop.graphics}\n` : '') +
        `Screen: ${laptop.screenSize}\n` +
        (laptop.battery ? `Battery: ${laptop.battery}\n` : '') +
        (laptop.os ? `OS: ${laptop.os}\n` : '') +
        `Unit Price: ${formatPrice(laptop.price)}\n` +
        `Quantity: ${item.quantity}\n` +
        `Subtotal: ${formatPrice(laptop.price * item.quantity)}\n`
      );
    }).filter(Boolean).join('\n');

    return (
      `Hello ${businessConfig.name},\n\n` +
      `I would like to place an order for the following laptop(s):\n\n` +
      `${itemsList}\n` +
      `*Grand Total: ${formatPrice(totalPrice)}*\n\n` +
      `Please confirm availability and delivery details.\nThank you.`
    );
  };

  /* -------------------------------------------
     EMPTY CART STATE
  -------------------------------------------- */
  if (cartCount === 0) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 pt-24 pb-16">
          <div className="max-w-2xl mx-auto text-center py-16">
            <div className="w-24 h-24 rounded-full bg-muted mx-auto mb-6 flex items-center justify-center">
              <ShoppingCart className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">
              Add some laptops to your cart to continue.
            </p>
            <Link to="/all-laptops">
              <Button size="lg" className="gap-2">
                <Package className="w-5 h-5" />
                Browse Laptops
              </Button>
            </Link>
          </div>
        </div>

        <Footer />
        <WhatsAppButton />
      </main>
    );
  }

  /* -------------------------------------------
     CART PAGE
  -------------------------------------------- */
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/all-laptops" className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-3xl font-bold">
            Your Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* CART ITEMS */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(laptop => {
              const quantity =
                cart.find(item => item.laptopId === laptop.id)?.quantity || 1;

              return (
                <div
                  key={laptop.id}
                  className="bg-card border rounded-xl p-4 flex gap-4"
                >
                  <Link to={`/product/${laptop.id}`}>
                    <img
                      src={laptop.image}
                      alt={laptop.name}
                      className="w-28 h-28 object-cover rounded-lg"
                    />
                  </Link>

                  <div className="flex-1">
                    <Link to={`/product/${laptop.id}`}>
                      <p className="text-xs uppercase font-semibold text-accent">
                        {laptop.brand}
                      </p>
                      <h3 className="font-bold hover:text-accent">
                        {laptop.name}
                      </h3>
                    </Link>

                    <p className="text-sm text-muted-foreground">{laptop.processor}</p>
                    <p className="text-sm text-muted-foreground">
                      {laptop.ram} • {laptop.storage}
                    </p>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(laptop.id, quantity - 1)}
                          className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center"
                        >
                          <Minus className="w-4 h-4" />
                        </button>

                        <span className="w-8 text-center font-semibold">
                          {quantity}
                        </span>

                        <button
                          onClick={() => updateQuantity(laptop.id, quantity + 1)}
                          className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="font-bold text-lg">
                        {formatPrice(laptop.price * quantity)}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(laptop.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              );
            })}

            <button
              onClick={clearCart}
              className="text-sm text-muted-foreground hover:text-destructive"
            >
              Clear Cart
            </button>
          </div>

          {/* ORDER SUMMARY */}
          <div className="lg:col-span-1">
            <div className="bg-card border rounded-xl p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                {cartItems.map(laptop => {
                  const quantity =
                    cart.find(item => item.laptopId === laptop.id)?.quantity || 1;

                  return (
                    <div key={laptop.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {laptop.name} × {quantity}
                      </span>
                      <span className="font-medium">
                        {formatPrice(laptop.price * quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-accent">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Delivery charges confirmed on WhatsApp
                </p>
              </div>

              {/* CHECKOUT */}
                <Button
                  variant="whatsapp"
                  size="lg"
                  className="w-full gap-2"
                  onClick={() => {
                    const whatsappUrl = getWhatsAppLink(getCheckoutMessage());
                
                    clearCart();                     
                    window.open(whatsappUrl, '_blank');
                    navigate('/thank-you');         
                  }}
                >
                  <MessageCircle className="w-5 h-5" />
                  Checkout on WhatsApp
                </Button>


              <p className="text-xs text-center text-muted-foreground mt-4">
                You’ll be redirected to WhatsApp to complete your order
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default CartPage;
