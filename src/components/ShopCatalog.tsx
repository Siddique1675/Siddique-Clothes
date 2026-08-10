import React, { useState, useMemo } from 'react';
import { Product, Category, CartItem } from '../types';
import { Heart, Eye, ShoppingBag, Star, SlidersHorizontal, Check, Sparkles, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShopCatalogProps {
  products: Product[];
  selectedCategory: Category;
  onSelectCategory: (cat: Category) => void;
  searchQuery: string;
  wishlist: Product[];
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size?: string, color?: string) => void;
}

export const ShopCatalog: React.FC<ShopCatalogProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  wishlist,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [onlyDeals, setOnlyDeals] = useState(false);
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>('All');
  const [addedItemAnimation, setAddedItemAnimation] = useState<string | null>(null);

  const categories: Category[] = [
    'All',
    'Supima Cotton',
    'Dresses',
    'Tops & Shirts',
    'Outerwear',
    'Knitwear',
    'Accessories',
  ];

  const sizeOptions = ['All', 'XS', 'S', 'M', 'L', 'XL'];

  // Filtered and Sorted Products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'All' && p.category !== selectedCategory) {
          return false;
        }
        // Search query filter
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          const matchesName = p.name.toLowerCase().includes(q);
          const matchesDesc = p.description.toLowerCase().includes(q);
          const matchesCat = p.category.toLowerCase().includes(q);
          const matchesFabric = p.fabric.toLowerCase().includes(q);
          if (!matchesName && !matchesDesc && !matchesCat && !matchesFabric) {
            return false;
          }
        }
        // Only deals filter
        if (onlyDeals && !p.originalPrice) {
          return false;
        }
        // Size filter
        if (selectedSizeFilter !== 'All' && !p.sizes.includes(selectedSizeFilter)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // featured
      });
  }, [products, selectedCategory, searchQuery, onlyDeals, selectedSizeFilter, sortBy]);

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize = product.sizes[0] || 'M';
    const defaultColor = product.colors[0]?.name || 'Standard';
    onAddToCart(product, defaultSize, defaultColor);

    // Trigger visual toast animation
    setAddedItemAnimation(product.id);
    setTimeout(() => setAddedItemAnimation(null), 1500);
  };

  return (
    <section id="shop" className="py-12 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-red-500 mb-2">
              <Sparkles className="w-4 h-4 text-red-500" />
              <span>US-Grown Supima Cotton Boutique</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Explore Female Fashion
            </h2>
          </div>

          <p className="text-gray-600 max-w-md text-sm font-medium">
            Handcrafted with silky extra-long staple Supima cotton and soft plush knits. Rated 4.9/5 by 450,000+ happy members.
          </p>
        </div>

        {/* Category Pills & Filters Navigation Bar */}
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-rose-100/80 mb-8 space-y-4">
          
          {/* Main Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-extrabold whitespace-nowrap transition cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-red-500 text-white shadow-md shadow-red-500/20'
                      : 'bg-rose-50/60 text-gray-700 hover:bg-rose-100/80 hover:text-red-600'
                  }`}
                >
                  <span>{cat}</span>
                  {cat === 'Supima Cotton' && (
                    <span className="text-[10px] bg-yellow-400 text-gray-900 px-1.5 py-0.5 rounded-full font-black">
                      100%
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Secondary Controls Bar (Sort, Size, Only Deals) */}
          <div className="flex flex-wrap items-center justify-between pt-3 border-t border-gray-100 gap-3 text-sm">
            
            <div className="flex flex-wrap items-center gap-4">
              {/* Only Deals Checkbox Toggle */}
              <label className="flex items-center gap-2 cursor-pointer select-none font-semibold text-gray-700 hover:text-red-500">
                <input
                  type="checkbox"
                  checked={onlyDeals}
                  onChange={(e) => setOnlyDeals(e.target.checked)}
                  className="w-4 h-4 rounded text-red-500 focus:ring-red-400 accent-red-500 cursor-pointer"
                />
                <span>20% Off Weekly Deals Only</span>
              </label>

              {/* Size Selector Filter */}
              <div className="flex items-center gap-1.5 bg-gray-100/80 rounded-full px-3 py-1">
                <span className="text-xs font-bold text-gray-500">Size:</span>
                {sizeOptions.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSizeFilter(sz)}
                    className={`px-2 py-0.5 text-xs font-bold rounded-full transition ${
                      selectedSizeFilter === sz
                        ? 'bg-gray-900 text-white shadow-xs'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gray-400" />
              <span className="text-xs font-bold text-gray-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-gray-100 border-none font-semibold text-gray-800 rounded-full px-3 py-1.5 outline-none focus:ring-2 focus:ring-red-400 text-xs cursor-pointer"
              >
                <option value="featured">Featured Collection</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated (★ 4.9+)</option>
              </select>
            </div>

          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-rose-200">
            <Filter className="w-12 h-12 text-rose-300 mx-auto mb-3 animate-bounce" />
            <h3 className="text-xl font-bold text-gray-900 mb-1">No garments match your filters</h3>
            <p className="text-gray-500 text-sm mb-4">Try clearing search terms or selecting another category.</p>
            <button
              onClick={() => {
                onSelectCategory('All');
                setOnlyDeals(false);
                setSelectedSizeFilter('All');
              }}
              className="bg-red-500 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-red-600 transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.some((item) => item.id === product.id);
              const discountPercent = product.originalPrice
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : null;

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group bg-white rounded-3xl overflow-hidden border border-rose-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative cursor-pointer"
                  onClick={() => onQuickView(product)}
                >
                  
                  {/* Top Image & Badge Container */}
                  <div className="relative aspect-3/4 overflow-hidden bg-rose-50/50">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                      {product.category === 'Supima Cotton' && (
                        <span className="bg-red-500 text-white font-black text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                          ★ SUPIMA 100%
                        </span>
                      )}
                      {discountPercent && (
                        <span className="bg-yellow-400 text-gray-900 font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                          {discountPercent}% OFF
                        </span>
                      )}
                      {product.isNew && (
                        <span className="bg-gray-900 text-white font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                          NEW ARRIVAL
                        </span>
                      )}
                    </div>

                    {/* Wishlist Toggle Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md shadow-md transition-transform active:scale-95 z-10 cursor-pointer ${
                        isWishlisted
                          ? 'bg-red-500 text-white'
                          : 'bg-white/80 text-gray-700 hover:bg-white hover:text-red-500'
                      }`}
                      title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>

                    {/* Hover Overlay Quick Action Bar */}
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(product);
                        }}
                        className="bg-white/90 hover:bg-white text-gray-900 font-bold text-xs px-4 py-2 rounded-full shadow-md flex items-center gap-1.5 transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick View</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Fabric tag */}
                      <span className="text-[11px] font-bold text-red-500 uppercase tracking-wide block mb-1">
                        {product.category}
                      </span>

                      {/* Product Title */}
                      <h3 className="font-bold text-gray-900 text-base group-hover:text-red-500 transition-colors line-clamp-1 mb-1">
                        {product.name}
                      </h3>

                      {/* Rating & Review Count */}
                      <div className="flex items-center gap-1 text-xs text-gray-600 mb-3">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        <span className="font-bold text-gray-900">{product.rating}</span>
                        <span className="text-gray-400">({product.reviewsCount})</span>
                      </div>

                      {/* Size swatches pill */}
                      <div className="flex items-center gap-1 mb-3">
                        {product.sizes.map((s) => (
                          <span
                            key={s}
                            className="text-[10px] font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price & Add to Cart Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-black text-gray-900">
                            ${product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs font-semibold text-gray-400 line-through">
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-bold text-emerald-600 block">
                          Code WEEK20 = ${(product.price * 0.8).toFixed(0)}
                        </span>
                      </div>

                      <button
                        onClick={(e) => handleQuickAdd(product, e)}
                        className={`p-3 rounded-2xl transition transform active:scale-90 flex items-center justify-center cursor-pointer shadow-md ${
                          addedItemAnimation === product.id
                            ? 'bg-emerald-500 text-white'
                            : 'bg-red-500 hover:bg-red-600 text-white'
                        }`}
                        title="Add to bag"
                      >
                        {addedItemAnimation === product.id ? (
                          <Check className="w-4 h-4 stroke-[3]" />
                        ) : (
                          <ShoppingBag className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
