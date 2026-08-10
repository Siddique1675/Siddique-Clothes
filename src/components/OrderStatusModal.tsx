import React, { useState } from 'react';
import { X, Search, Truck, Package, CheckCircle2, Clock, MapPin, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OrderStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface OrderDetails {
  id: string;
  status: 'In Transit' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  estimatedDelivery: string;
  daysRemaining: string;
  carrier: string;
  trackingNumber: string;
  destination: string;
  itemsSummary: string;
  currentStep: number; // 1 to 4
}

export const OrderStatusModal: React.FC<OrderStatusModalProps> = ({ isOpen, onClose }) => {
  const [orderIdInput, setOrderIdInput] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<OrderDetails | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (!isOpen) return null;

  const mockLookupOrder = (id: string): OrderDetails => {
    const cleanId = id.trim().toUpperCase();
    const isPlacedOrder = cleanId.includes('89420') || cleanId.startsWith('SC-');

    return {
      id: cleanId.startsWith('SC-') ? cleanId : `SC-${cleanId}`,
      status: 'In Transit',
      estimatedDelivery: 'Thursday, Aug 13, 2026',
      daysRemaining: '2 to 3 Business Days',
      carrier: 'FedEx Express Couture Air',
      trackingNumber: `FDX-9941-${Math.floor(1000 + Math.random() * 9000)}`,
      destination: 'Los Angeles, CA, USA',
      itemsSummary: 'Siddique 100% US-Grown Supima Cotton Apparel Package',
      currentStep: 3,
    };
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderIdInput.trim()) {
      setHasError(true);
      return;
    }
    setHasError(false);
    setIsSearching(true);

    setTimeout(() => {
      const result = mockLookupOrder(orderIdInput);
      setSearchedOrder(result);
      setIsSearching(false);
    }, 500);
  };

  const handleQuickDemo = (demoId: string) => {
    setOrderIdInput(demoId);
    setHasError(false);
    setIsSearching(true);
    setTimeout(() => {
      setSearchedOrder(mockLookupOrder(demoId));
      setIsSearching(false);
    }, 400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 20 }}
          className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-rose-100 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="space-y-1 mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 border border-red-100 rounded-full text-[11px] font-black text-red-600 uppercase tracking-wider">
              <Truck className="w-3.5 h-3.5" />
              <span>Real-Time Express Tracking</span>
            </div>
            <h3 className="text-2xl font-black text-gray-900 pt-1">
              Check Order Status
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm font-medium">
              Enter your Siddique Clothes Order ID to view estimated delivery time and shipping progress.
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="space-y-3 mb-6">
            <div>
              <label className="block text-xs font-black uppercase text-gray-700 tracking-wider mb-1.5">
                Order ID Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. SC-89420 or SC-12345"
                  value={orderIdInput}
                  onChange={(e) => {
                    setOrderIdInput(e.target.value);
                    if (hasError) setHasError(false);
                  }}
                  className={`w-full pl-10 pr-24 py-3 bg-gray-50 border ${
                    hasError ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-red-400'
                  } rounded-2xl text-sm font-bold text-gray-900 outline-none focus:ring-2 transition`}
                />
                <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" />
                <button
                  type="submit"
                  disabled={isSearching}
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-red-500 hover:bg-red-600 text-white font-bold text-xs rounded-xl transition flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  {isSearching ? (
                    <span>Checking...</span>
                  ) : (
                    <>
                      <span>Track</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
              {hasError && (
                <p className="text-xs text-red-500 font-semibold mt-1">
                  Please enter a valid Order ID (e.g., SC-89420).
                </p>
              )}
            </div>

            {/* Quick Demo Chips */}
            <div className="flex items-center gap-2 pt-1 text-xs text-gray-500 font-medium">
              <span>Try recent orders:</span>
              <button
                type="button"
                onClick={() => handleQuickDemo('SC-89420')}
                className="px-2.5 py-1 bg-gray-100 hover:bg-rose-50 hover:text-red-600 border border-gray-200 rounded-lg text-gray-800 font-extrabold text-[11px] transition cursor-pointer"
              >
                #SC-89420
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('SC-10294')}
                className="px-2.5 py-1 bg-gray-100 hover:bg-rose-50 hover:text-red-600 border border-gray-200 rounded-lg text-gray-800 font-extrabold text-[11px] transition cursor-pointer"
              >
                #SC-10294
              </button>
            </div>
          </form>

          {/* Searched Result Box */}
          {searchedOrder && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5 bg-rose-50/60 rounded-3xl p-5 border border-rose-100"
            >
              {/* Order Header Card */}
              <div className="flex items-center justify-between pb-3 border-b border-rose-200/80">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 block">
                    Order Reference
                  </span>
                  <span className="text-lg font-black text-gray-900">
                    {searchedOrder.id}
                  </span>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-800 font-black text-xs rounded-full">
                    <Truck className="w-3.5 h-3.5 text-emerald-600" />
                    {searchedOrder.status}
                  </span>
                </div>
              </div>

              {/* Estimated Delivery Highlight Card */}
              <div className="p-4 bg-white rounded-2xl border border-rose-100 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-gray-500">
                  <span className="flex items-center gap-1.5 text-red-500">
                    <Clock className="w-4 h-4" />
                    Estimated Delivery
                  </span>
                  <span className="bg-rose-100 text-red-700 px-2.5 py-0.5 rounded-md text-[11px] font-extrabold">
                    {searchedOrder.daysRemaining}
                  </span>
                </div>

                <div className="text-xl sm:text-2xl font-black text-gray-900">
                  {searchedOrder.estimatedDelivery}
                </div>

                <div className="pt-2 grid grid-cols-2 gap-2 text-xs font-semibold text-gray-600 border-t border-gray-100">
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Carrier</span>
                    <span className="text-gray-800 font-extrabold">{searchedOrder.carrier}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Tracking #</span>
                    <span className="text-gray-800 font-extrabold">{searchedOrder.trackingNumber}</span>
                  </div>
                </div>
              </div>

              {/* Shipping Progress Timeline */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-700">
                  Delivery Timeline
                </h4>
                <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-rose-200">
                  
                  {/* Step 1 */}
                  <div className="relative">
                    <div className="absolute -left-6 top-0 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-xs">
                      <span className="font-extrabold text-gray-900 block">Order Placed & Confirmed</span>
                      <span className="text-[11px] text-gray-500 font-medium">100% Supima Cotton Reserved</span>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative">
                    <div className="absolute -left-6 top-0 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-xs">
                      <span className="font-extrabold text-gray-900 block">Quality Tailoring & Inspection</span>
                      <span className="text-[11px] text-gray-500 font-medium">Seamless Quality Check Passed</span>
                    </div>
                  </div>

                  {/* Step 3 - Active */}
                  <div className="relative">
                    <div className="absolute -left-6 top-0 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px] ring-4 ring-red-100 animate-pulse">
                      <Truck className="w-3 h-3" />
                    </div>
                    <div className="text-xs">
                      <span className="font-extrabold text-red-600 block">Dispatched & In Transit</span>
                      <span className="text-[11px] text-gray-600 font-semibold">En route with express courier</span>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="relative opacity-50">
                    <div className="absolute -left-6 top-0 w-5 h-5 rounded-full bg-gray-300 text-white flex items-center justify-center text-[10px]">
                      <Package className="w-3 h-3" />
                    </div>
                    <div className="text-xs">
                      <span className="font-extrabold text-gray-700 block">Delivered to Doorstep</span>
                      <span className="text-[11px] text-gray-500 font-medium">Expected Aug 13</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Package Details */}
              <div className="p-3 bg-white rounded-xl border border-rose-100 flex items-center gap-3 text-xs font-semibold text-gray-700">
                <ShieldCheck className="w-5 h-5 text-red-500 shrink-0" />
                <div>
                  <span className="block text-[11px] text-gray-400 uppercase font-bold">Package Content</span>
                  <span className="text-gray-800">{searchedOrder.itemsSummary}</span>
                </div>
              </div>

            </motion.div>
          )}

          {/* Modal Footer Note */}
          <div className="mt-6 text-center pt-3 border-t border-gray-100">
            <p className="text-[11px] font-semibold text-gray-400">
              Need assistance? Email us at <span className="text-red-500 font-bold">support@siddiqueclothes.com</span>
            </p>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
