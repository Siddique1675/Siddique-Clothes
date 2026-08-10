import React, { useState } from 'react';
import { Heart, Send, Shield, Truck, RotateCcw, Award } from 'lucide-react';

interface FooterProps {
  onNavClick: (tab: string) => void;
  onOpenMembership: () => void;
  onOpenOrderStatus: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick, onOpenMembership, onOpenOrderStatus }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSuccess(false), 4000);
    }
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
      
      {/* Value Proposition Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-gray-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="space-y-1">
          <div className="w-10 h-10 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-2">
            <Award className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-sm text-white">100% US Supima</h4>
          <p className="text-xs text-gray-400 font-medium">Certified extra-long staple</p>
        </div>

        <div className="space-y-1">
          <div className="w-10 h-10 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-2">
            <Truck className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-sm text-white">Express Delivery</h4>
          <p className="text-xs text-gray-400 font-medium">Free shipping over $50</p>
        </div>

        <div className="space-y-1">
          <div className="w-10 h-10 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-2">
            <RotateCcw className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-sm text-white">100-Day Returns</h4>
          <p className="text-xs text-gray-400 font-medium">Hassle-free guarantee</p>
        </div>

        <div className="space-y-1">
          <div className="w-10 h-10 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-2">
            <Shield className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-sm text-white">Secure Checkout</h4>
          <p className="text-xs text-gray-400 font-medium">256-bit encrypted SSL</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Brand Info */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-red-500 text-white flex items-center justify-center font-black text-lg">
              <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
                <path d="M12 2C10.5 2 9.5 3 9.5 4.5C9.5 5.5 10 6.2 10.8 6.7L8 10C7.5 10.5 7 11.5 7.5 12.5L9 21C9.2 21.6 9.8 22 10.5 22H13.5C14.2 22 14.8 21.6 15 21L16.5 12.5C17 11.5 16.5 10.5 16 10L13.2 6.7C14 6.2 14.5 5.5 14.5 4.5C14.5 3 13.5 2 12 2Z" />
              </svg>
            </div>
            <span className="text-2xl font-black text-white">Siddique Clothes</span>
          </div>

          <p className="text-gray-400 text-sm font-medium leading-relaxed">
            Crafting elegant female apparel from soft, durable, US-grown Supima cotton. Designed for timeless comfort and vibrant longevity.
          </p>

          <button
            onClick={onOpenMembership}
            className="inline-block bg-red-500 hover:bg-red-600 text-white font-extrabold text-xs px-5 py-2.5 rounded-full shadow-md transition"
          >
            Claim 20% Off Member Coupon
          </button>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-xs font-black uppercase text-gray-300 tracking-wider">
            Collection
          </h4>
          <ul className="space-y-2 text-sm text-gray-400 font-medium">
            <li><button onClick={() => onNavClick('shop')} className="hover:text-red-400 transition">Supima Cotton Basics</button></li>
            <li><button onClick={() => onNavClick('shop')} className="hover:text-red-400 transition">Dresses & Midis</button></li>
            <li><button onClick={() => onNavClick('shop')} className="hover:text-red-400 transition">Outerwear & Jackets</button></li>
            <li><button onClick={() => onNavClick('shop')} className="hover:text-red-400 transition">Knitwear & Sweaters</button></li>
            <li><button onClick={() => onNavClick('deals')} className="hover:text-red-400 transition">Weekly 20% Deals</button></li>
          </ul>
        </div>

        {/* About & Support */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-xs font-black uppercase text-gray-300 tracking-wider">
            Customer Care
          </h4>
          <ul className="space-y-2 text-sm text-gray-400 font-medium">
            <li><button onClick={() => onNavClick('about')} className="hover:text-red-400 transition">Supima Quality Story</button></li>
            <li><button onClick={() => onNavClick('contact')} className="hover:text-red-400 transition">Size & Fit Guide</button></li>
            <li><button onClick={onOpenOrderStatus} className="hover:text-red-400 transition cursor-pointer">Order Tracking</button></li>
            <li><button onClick={() => onNavClick('contact')} className="hover:text-red-400 transition">Contact Concierge</button></li>
            <li><button onClick={() => onNavClick('blog')} className="hover:text-red-400 transition">Style Editorial</button></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="text-xs font-black uppercase text-gray-300 tracking-wider">
            Weekly Fashion Newsletter
          </h4>
          <p className="text-xs text-gray-400 font-medium">
            Subscribe to receive new season drops, care tips, and exclusive subscriber discount codes directly in your inbox.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Enter your email..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="bg-gray-800 border border-gray-700 text-white px-4 py-2.5 rounded-xl text-xs font-medium outline-none focus:border-red-500 flex-1"
              />
              <button
                type="submit"
                className="bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shrink-0 flex items-center gap-1 cursor-pointer"
              >
                <span>Join</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {newsletterSuccess && (
              <span className="text-xs text-emerald-400 font-bold block">
                ✓ Thank you for subscribing to Siddique Clothes!
              </span>
            )}
          </form>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-gray-500">
        <p>© 2026 Siddique Clothes Inc. All rights reserved. Made with Supima Cotton.</p>
        <div className="flex items-center gap-4">
          <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
          <span>•</span>
          <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
          <span>•</span>
          <span className="hover:text-gray-300 cursor-pointer">Cookie Preferences</span>
        </div>
      </div>
    </footer>
  );
};
