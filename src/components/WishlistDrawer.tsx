import React from 'react';
import { Product } from '../types';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemoveWishlist: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveWishlist,
  onMoveToCart,
}) => {
  if (!isOpen) return null;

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
            
            {/* Header */}
            <div className="p-6 border-b border-rose-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center font-bold">
                  <Heart className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900">
                    Saved Wishlist
                  </h2>
                  <span className="text-xs text-gray-500 font-semibold">
                    {wishlist.length} favorite items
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

            {/* List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlist.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <Heart className="w-12 h-12 text-rose-200 mx-auto" />
                  <p className="text-gray-500 font-bold text-sm">Your wishlist is currently empty.</p>
                  <button
                    onClick={onClose}
                    className="bg-red-500 text-white font-extrabold px-6 py-2.5 rounded-full text-xs"
                  >
                    Browse Fashion Items
                  </button>
                </div>
              ) : (
                wishlist.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3 bg-rose-50/50 rounded-2xl border border-rose-100 items-center justify-between"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-20 object-cover rounded-xl border border-rose-100 shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-black uppercase text-red-500 block">
                        {item.category}
                      </span>
                      <h4 className="font-extrabold text-sm text-gray-900 truncate">
                        {item.name}
                      </h4>
                      <span className="font-black text-sm text-gray-900 block mt-1">
                        ${item.price}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => onMoveToCart(item)}
                        className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-xs transition"
                        title="Move to bag"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onRemoveWishlist(item)}
                        className="p-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl transition"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 bg-slate-50 border-t border-gray-100">
              <button
                onClick={onClose}
                className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3.5 rounded-2xl text-sm transition"
              >
                Back To Shop
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
