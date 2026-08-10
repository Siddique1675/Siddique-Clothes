import React, { useState } from 'react';
import { X, Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div id="contact" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-3xl max-w-lg w-full p-8 relative shadow-2xl border border-rose-100"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-2 mb-6">
            <span className="text-xs font-black uppercase tracking-widest text-red-500">
              Customer Support & Concierge
            </span>
            <h3 className="text-2xl font-black text-gray-900">
              Get in Touch with Siddique Clothes
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm font-medium">
              Have a question about Supima sizing, order tracking, or wholesale? Our fashion support team responds within 2 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 text-xs font-semibold text-gray-700">
            <div className="p-3 bg-rose-50 rounded-xl flex items-center gap-2 border border-rose-100">
              <Mail className="w-4 h-4 text-red-500 shrink-0" />
              <span className="truncate">support@siddiqueclothes.com</span>
            </div>
            <div className="p-3 bg-rose-50 rounded-xl flex items-center gap-2 border border-rose-100">
              <Phone className="w-4 h-4 text-red-500 shrink-0" />
              <span>+1 (800) 555-SIDD</span>
            </div>
            <div className="p-3 bg-rose-50 rounded-xl flex items-center gap-2 border border-rose-100">
              <MapPin className="w-4 h-4 text-red-500 shrink-0" />
              <span>5th Ave, NYC</span>
            </div>
          </div>

          {submitted ? (
            <div className="p-6 bg-emerald-50 text-center rounded-2xl border border-emerald-200 space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <h4 className="font-black text-base text-gray-900">Message Sent Successfully!</h4>
              <p className="text-xs font-medium text-gray-600">
                Thank you, {form.name}. Our styling team will email you shortly.
              </p>
              <button
                onClick={onClose}
                className="mt-3 bg-gray-900 text-white font-bold px-6 py-2 rounded-xl text-xs"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-extrabold text-gray-600 uppercase mb-1">
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-gray-600 uppercase mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@domain.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-gray-600 uppercase mb-1">
                  How can we help you?
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Inquire about custom sizing, fabric details or order status..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white font-black py-3 rounded-2xl text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Support Request</span>
              </button>
            </form>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
