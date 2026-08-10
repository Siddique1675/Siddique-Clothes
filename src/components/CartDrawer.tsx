import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, Tag, ShoppingBag, Truck, Check, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onOpenOrderStatus?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenOrderStatus,
}) => {
  const [couponCode, setCouponCode] = useState('WEEK20');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent: number } | null>({
    code: 'WEEK20',
    discountPercent: 20,
  });
  const [couponError, setCouponError] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [customerInfo, setCustomerInfo] = useState({
    name: 'Sophia Martinez',
    email: 'sophia.m@example.com',
    address: '742 Evergreen Terrace, New York, NY 10001',
  });

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = appliedCoupon ? (subtotal * appliedCoupon.discountPercent) / 100 : 0;
  const freeShippingThreshold = 50;
  const shippingFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 5.99;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'WEEK20') {
      setAppliedCoupon({ code: 'WEEK20', discountPercent: 20 });
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code. Try WEEK20 for 20% off.');
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('success');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute inset-y-0 right-0 max-w-full flex pl-10"
        >
          <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
            
            {/* Drawer Header */}
            <div className="p-6 bg-white border-b border-rose-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center font-bold">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900">
                    Your Shopping Bag
                  </h2>
                  <span className="text-xs text-gray-500 font-semibold">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)} items selected
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {checkoutStep === 'success' ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 font-black text-xs uppercase tracking-wider rounded-full">
                    Order Confirmed #SC-89420
                  </span>

                  <h3 className="text-2xl font-black text-gray-900">
                    Thank You, {customerInfo.name}!
                  </h3>

                  <p className="text-sm font-medium text-gray-600 max-w-xs mx-auto">
                    Your Siddique Clothes order containing 100% Supima cotton garments is being tailored and prepared for express shipping to <strong>{customerInfo.address}</strong>.
                  </p>

                  <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 text-left text-xs font-semibold text-gray-700 space-y-1">
                    <div className="flex justify-between">
                      <span>Total Paid:</span>
                      <strong className="text-gray-900">${total.toFixed(2)}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Discount Applied:</span>
                      <strong className="text-emerald-600">-$${discountAmount.toFixed(2)} (WEEK20)</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimated Delivery:</span>
                      <strong className="text-red-500">2-3 Business Days</strong>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    {onOpenOrderStatus && (
                      <button
                        onClick={() => {
                          onClearCart();
                          setCheckoutStep('cart');
                          onClose();
                          onOpenOrderStatus();
                        }}
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-black py-3.5 rounded-full shadow-lg transition cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Truck className="w-4 h-4" />
                        <span>Track Order Status Live</span>
                      </button>
                    )}
                    <button
                      onClick={() => {
                        onClearCart();
                        setCheckoutStep('cart');
                        onClose();
                      }}
                      className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 rounded-full transition cursor-pointer"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              ) : checkoutStep === 'checkout' ? (
                <form onSubmit={handleCompleteOrder} className="space-y-4">
                  <h3 className="text-lg font-black text-gray-900 border-b border-gray-100 pb-2">
                    Shipping & Payment Details
                  </h3>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-red-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-red-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                      Shipping Address
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-red-400"
                    />
                  </div>

                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800 font-bold flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Free Express Shipping Applied!</span>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="w-1/3 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold text-xs"
                    >
                      Back to Bag
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-black text-sm shadow-md transition"
                    >
                      Place Order (${total.toFixed(2)})
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  {/* Free Shipping Progress */}
                  <div className="bg-rose-50/80 p-4 rounded-2xl border border-rose-100 space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-800">
                      <span className="flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-red-500" />
                        {subtotal >= freeShippingThreshold ? (
                          <strong className="text-emerald-600">You unlocked FREE Express Shipping!</strong>
                        ) : (
                          <span>Add ${(freeShippingThreshold - subtotal).toFixed(2)} more for FREE Shipping</span>
                        )}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-rose-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-500 transition-all duration-500"
                        style={{ width: `${shippingProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Cart Items List */}
                  {cart.length === 0 ? (
                    <div className="py-12 text-center space-y-3">
                      <ShoppingBag className="w-12 h-12 text-rose-200 mx-auto" />
                      <p className="text-gray-500 font-bold text-sm">Your shopping bag is empty.</p>
                      <button
                        onClick={onClose}
                        className="bg-red-500 text-white font-extrabold px-6 py-2.5 rounded-full text-xs"
                      >
                        Start Browsing Collection
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item, idx) => (
                        <div
                          key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                          className="flex gap-4 p-3 bg-gray-50/80 rounded-2xl border border-gray-100"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="w-16 h-20 object-cover rounded-xl border border-rose-100 shrink-0"
                          />

                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start">
                                <h4 className="font-extrabold text-sm text-gray-900 line-clamp-1">
                                  {item.product.name}
                                </h4>
                                <button
                                  onClick={() => onRemoveItem(idx)}
                                  className="text-gray-400 hover:text-red-500 p-1"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              <div className="text-xs text-gray-500 font-semibold space-x-2 mt-0.5">
                                <span>Size: <strong>{item.selectedSize}</strong></span>
                                <span>•</span>
                                <span>Color: <strong>{item.selectedColor}</strong></span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between mt-2">
                              <span className="font-black text-sm text-gray-900">
                                ${(item.product.price * item.quantity).toFixed(0)}
                              </span>

                              <div className="flex items-center border border-gray-300 rounded-lg bg-white">
                                <button
                                  onClick={() => onUpdateQuantity(idx, -1)}
                                  className="px-2 py-0.5 text-xs font-bold text-gray-600 hover:bg-gray-100"
                                >
                                  -
                                </button>
                                <span className="px-2 text-xs font-extrabold">{item.quantity}</span>
                                <button
                                  onClick={() => onUpdateQuantity(idx, 1)}
                                  className="px-2 py-0.5 text-xs font-bold text-gray-600 hover:bg-gray-100"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Coupon Form */}
                  {cart.length > 0 && (
                    <form onSubmit={handleApplyCoupon} className="space-y-2 pt-2">
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            placeholder="Coupon code (e.g. WEEK20)"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold uppercase outline-none focus:ring-2 focus:ring-red-400"
                          />
                        </div>
                        <button
                          type="submit"
                          className="bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition"
                        >
                          Apply
                        </button>
                      </div>

                      {appliedCoupon && (
                        <div className="flex items-center justify-between text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                          <span className="flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" />
                            Coupon <strong>{appliedCoupon.code}</strong> Applied (20% Off)
                          </span>
                          <button
                            type="button"
                            onClick={() => setAppliedCoupon(null)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {couponError && (
                        <span className="text-[11px] text-red-500 font-semibold block">
                          {couponError}
                        </span>
                      )}
                    </form>
                  )}
                </>
              )}

            </div>

            {/* Footer Order Totals */}
            {cart.length > 0 && checkoutStep === 'cart' && (
              <div className="p-6 bg-slate-50 border-t border-gray-200 space-y-3">
                <div className="space-y-1 text-xs font-semibold text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Weekly Promo (20% OFF)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Estimated Shipping</span>
                    <span>{shippingFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `$${shippingFee}`}</span>
                  </div>

                  <div className="flex justify-between pt-2 border-t border-gray-200 text-base font-black text-gray-900">
                    <span>Estimated Total</span>
                    <span className="text-red-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => setCheckoutStep('checkout')}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-black py-4 rounded-2xl shadow-lg transition transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed To Checkout</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
