import React, { useState } from 'react';
import { X, Sparkles, Check, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MembershipModal: React.FC<MembershipModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl border border-rose-100 overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Decorative Header Banner */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-gradient-to-tr from-red-500 to-rose-400 text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-red-500/30">
              <Gift className="w-8 h-8" />
            </div>

            <span className="px-3 py-1 bg-yellow-400 text-gray-900 font-black text-[11px] uppercase tracking-wider rounded-full inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Member Perk
            </span>

            <h3 className="text-2xl font-black text-gray-900">
              Join Siddique Clothes Club
            </h3>

            <p className="text-gray-600 text-sm font-medium">
              Subscribe to unlock <strong>20% OFF</strong> your first Supima cotton order, free express shipping, and exclusive flash sale access.
            </p>
          </div>

          {isSubmitted ? (
            <div className="mt-6 p-6 bg-rose-50 rounded-2xl border border-rose-200 text-center space-y-3">
              <div className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="font-extrabold text-lg text-gray-900">You’re Officially In!</h4>
              <p className="text-xs font-semibold text-gray-600">
                Your 20% discount code is <strong className="text-red-600 font-mono text-sm bg-white px-2 py-1 rounded">WEEK20</strong>. It is ready for your cart!
              </p>
              <button
                onClick={onClose}
                className="w-full bg-red-500 text-white font-extrabold py-3 rounded-xl text-xs shadow-md mt-2"
              >
                Start Shopping Now
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="your.email@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white font-black py-3.5 rounded-2xl text-sm shadow-lg transition transform active:scale-95 cursor-pointer"
              >
                Claim My 20% OFF Coupon
              </button>

              <p className="text-[11px] text-gray-400 text-center font-semibold">
                By joining, you agree to receive Siddique Clothes fashion updates. Unsubscribe anytime.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
