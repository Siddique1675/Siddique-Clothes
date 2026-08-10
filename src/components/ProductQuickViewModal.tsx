import React, { useState } from 'react';
import { Product } from '../types';
import { X, Star, Heart, ShoppingBag, ShieldCheck, Truck, RotateCcw, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState<number>(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      onClose();
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl border border-rose-100"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Left Image Column */}
            <div className="relative rounded-2xl overflow-hidden aspect-3/4 bg-rose-50 border border-rose-100">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />

              {product.category === 'Supima Cotton' && (
                <span className="absolute top-4 left-4 bg-red-500 text-white font-black text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  100% US SUPIMA
                </span>
              )}
            </div>

            {/* Right Product Details Column */}
            <div className="space-y-6">
              
              <div>
                <span className="text-xs font-black uppercase text-red-500 tracking-wider">
                  {product.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">
                  {product.name}
                </h2>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-extrabold text-sm text-gray-900">{product.rating}</span>
                  <span className="text-xs text-gray-400">({product.reviewsCount} verified reviews)</span>
                </div>
              </div>

              {/* Pricing */}
              <div className="flex items-baseline gap-3 p-3 bg-rose-50/60 rounded-2xl border border-rose-100">
                <span className="text-3xl font-black text-gray-900">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-sm font-semibold text-gray-400 line-through">
                    ${product.originalPrice}
                  </span>
                )}
                <span className="ml-auto bg-red-500 text-white font-extrabold text-xs px-2.5 py-1 rounded-full">
                  Use code WEEK20 for 20% OFF
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm font-medium leading-relaxed">
                {product.description}
              </p>

              {/* Fabric details badge */}
              <div className="p-3 bg-gray-50 rounded-2xl text-xs font-semibold text-gray-700 flex items-center gap-2 border border-gray-200">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Fabric Spec: <strong>{product.fabric}</strong></span>
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-xs font-extrabold uppercase text-gray-500 mb-2">
                  Color: <span className="text-gray-900">{selectedColor}</span>
                </label>
                <div className="flex items-center gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-8 h-8 rounded-full border-2 transition transform cursor-pointer flex items-center justify-center ${
                        selectedColor === c.name
                          ? 'border-gray-900 scale-110 shadow-md'
                          : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    >
                      {selectedColor === c.name && (
                        <Check className={`w-4 h-4 ${c.hex === '#FFFFFF' ? 'text-black' : 'text-white'}`} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-extrabold uppercase text-gray-500">
                    Select Size
                  </label>
                  <span className="text-xs text-red-500 font-bold underline cursor-pointer">
                    Size Guide
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-4 py-2 text-xs font-extrabold rounded-xl border transition cursor-pointer ${
                        selectedSize === s
                          ? 'bg-gray-900 text-white border-gray-900 shadow-md'
                          : 'bg-white text-gray-800 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity + Add to Cart Controls */}
              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center border border-gray-300 rounded-2xl overflow-hidden bg-gray-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-2.5 font-bold text-gray-600 hover:bg-gray-200"
                  >
                    -
                  </button>
                  <span className="px-4 font-black text-sm text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-2.5 font-bold text-gray-600 hover:bg-gray-200"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  className={`flex-1 py-3.5 rounded-2xl font-black text-sm transition transform active:scale-95 flex items-center justify-center gap-2 shadow-lg cursor-pointer ${
                    addedAnimation
                      ? 'bg-emerald-500 text-white'
                      : 'bg-red-500 hover:bg-red-600 text-white'
                  }`}
                >
                  {addedAnimation ? (
                    <>
                      <Check className="w-5 h-5 stroke-[3]" />
                      <span>Added to Shopping Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>Add To Bag — ${(product.price * quantity).toFixed(0)}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer ${
                    isWishlisted
                      ? 'bg-red-500 text-white border-red-500'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-rose-50 hover:text-red-500'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Perks */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100 text-xs font-semibold text-gray-600">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-red-500" />
                  <span>Free Express Delivery over $50</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-red-500" />
                  <span>100-Day Easy Returns</span>
                </div>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
