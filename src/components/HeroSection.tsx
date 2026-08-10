import React, { useState } from 'react';
import { ArrowDown, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Category } from '../types';

// Use the generated hero image asset
import heroModelImg from '../assets/images/hero_fashion_model_v2_1786346970795.jpg';

interface HeroSectionProps {
  onSelectCategory: (cat: Category) => void;
  onShopNowClick: () => void;
  onSignUpClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectCategory,
  onShopNowClick,
  onSignUpClick,
}) => {
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [selectedCategoryLabel, setSelectedCategoryLabel] = useState<string>('Select Catagory');

  const categories: { label: string; value: Category }[] = [
    { label: 'All Collection', value: 'All' },
    { label: 'Supima Cotton Specials', value: 'Supima Cotton' },
    { label: 'Dresses & Midis', value: 'Dresses' },
    { label: 'Tops & Shirts', value: 'Tops & Shirts' },
    { label: 'Outerwear & Jackets', value: 'Outerwear' },
    { label: 'Knitwear & Sweaters', value: 'Knitwear' },
    { label: 'Accessories & Bandanas', value: 'Accessories' },
  ];

  const handleCategoryPick = (cat: { label: string; value: Category }) => {
    setSelectedCategoryLabel(cat.label);
    setIsCategoryDropdownOpen(false);
    onSelectCategory(cat.value);
  };

  const happyCustomers = [
    {
      id: '1',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    },
    {
      id: '2',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    },
    {
      id: '3',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80',
    },
  ];

  return (
    <section className="relative my-4 sm:my-6 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      {/* Main Hero Card Container matching exact screenshot coral gradient */}
      <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-gradient-to-br from-[#FF5252] via-[#F03E3E] to-[#D82929] text-white p-6 sm:p-10 lg:p-14 shadow-2xl">
        
        {/* Subtle Decorative Background Circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-black/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
          
          {/* Left Column Text & Controls */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Top Subtitle Offer */}
            <div className="inline-block">
              <span className="text-white/90 text-sm sm:text-base font-semibold tracking-wide">
                Exclusive Offer 20% off This Week
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
                Stylish <br />
                <span className="text-white">Female Clothes</span>
              </h1>
            </div>

            {/* Cotton Subtitle Guarantee */}
            <p className="text-white/95 text-base sm:text-xl font-medium max-w-lg leading-relaxed">
              Made from Sof, Durable, US- grown <strong className="font-extrabold underline decoration-white/50 underline-offset-4">Supima Cotton</strong>.
            </p>

            {/* Category Dropdown + Shop Now Pill Control Bar */}
            <div className="pt-2 relative">
              <div className="bg-white/20 backdrop-blur-md p-2 rounded-full flex items-center justify-between gap-2 max-w-lg border border-white/30 shadow-xl">
                
                {/* Select Category Button with Arrow */}
                <div className="relative flex-1">
                  <button
                    onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                    className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base px-4 sm:px-6 py-3.5 rounded-full flex items-center justify-between gap-2 transition cursor-pointer"
                  >
                    <span className="truncate">{selectedCategoryLabel}</span>
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <ArrowDown className={`w-4 h-4 transition-transform duration-300 ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {/* Dropdown Options List */}
                  <AnimatePresence>
                    {isCategoryDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full mt-2 w-full bg-white text-gray-900 rounded-2xl shadow-2xl py-2 z-50 border border-rose-100"
                      >
                        <div className="px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gray-400 border-b border-gray-100">
                          Browse Collection
                        </div>
                        {categories.map((cat) => (
                          <button
                            key={cat.value}
                            onClick={() => handleCategoryPick(cat)}
                            className="w-full text-left px-4 py-2.5 text-sm font-semibold hover:bg-rose-50 text-gray-800 hover:text-red-600 transition flex items-center justify-between cursor-pointer"
                          >
                            <span>{cat.label}</span>
                            {selectedCategoryLabel === cat.label && (
                              <CheckCircle2 className="w-4 h-4 text-red-500" />
                            )}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* White Shop Now Button */}
                <button
                  onClick={onShopNowClick}
                  className="bg-white text-[#F03E3E] font-black text-sm sm:text-base px-6 sm:px-8 py-3.5 rounded-full hover:bg-rose-50 shadow-md transition transform hover:scale-105 active:scale-95 shrink-0 flex items-center gap-2 cursor-pointer"
                >
                  <span>Shop Now</span>
                </button>
              </div>
            </div>

            {/* Happy Customer Card (exact screenshot element) */}
            <div className="pt-2">
              <div className="bg-white/20 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-white/30 inline-flex items-center gap-4 shadow-lg">
                
                {/* 3 Overlapping Customer Avatars */}
                <div className="flex -space-x-3 overflow-hidden">
                  {happyCustomers.map((c) => (
                    <img
                      key={c.id}
                      src={c.avatar}
                      alt="Customer Avatar"
                      referrerPolicy="no-referrer"
                      className="inline-block h-10 w-10 sm:h-12 sm:w-12 rounded-full ring-2 ring-white object-cover shadow-sm"
                    />
                  ))}
                </div>

                {/* Rating & Review Details */}
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">
                    Our Happy Customer
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-white/90 font-medium mt-0.5">
                    <div className="flex text-yellow-300">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </div>
                    <span className="font-extrabold text-white">8.5</span>
                    <span className="text-white/80">(453k Reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Not Yet Member Footer Bar */}
            <div className="pt-4 flex items-center gap-4">
              <span className="text-white font-medium text-sm sm:text-base">
                Not Yet Member?
              </span>
              <button
                onClick={onSignUpClick}
                className="bg-white/20 hover:bg-white text-white hover:text-red-600 font-bold px-6 py-2.5 rounded-full border border-white/40 shadow-sm transition text-sm cursor-pointer"
              >
                Sign Up Now
              </button>
            </div>

          </div>

          {/* Right Column: Circular Backdrop with Fashion Model */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            
            {/* Outer Glowing Circle Backdrop */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[440px] lg:h-[440px]">
              
              {/* Circular coral backdrop ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/30 via-white/10 to-white/20 backdrop-blur-sm p-3 shadow-2xl border border-white/40">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#FF6B6B] to-[#D82929] overflow-hidden relative shadow-inner">
                  
                  {/* Generated Fashion Model Image */}
                  <motion.img
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    src={heroModelImg}
                    alt="Siddique Clothes Fashion Model"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  />
                  
                </div>
              </div>

              {/* Floating Floating Discount Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute top-4 -right-2 sm:right-2 bg-white text-gray-900 rounded-2xl p-3 shadow-xl border border-rose-100 flex items-center gap-2.5 z-20"
              >
                <div className="w-10 h-10 rounded-xl bg-red-500 text-white flex items-center justify-center font-black text-sm shadow-md">
                  20%
                </div>
                <div>
                  <span className="block text-xs font-black text-gray-900">SUPIMA COTTON</span>
                  <span className="block text-[11px] font-semibold text-red-500">Code: WEEK20</span>
                </div>
              </motion.div>

              {/* Floating Quality Stamp */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-2 -left-2 bg-white/95 backdrop-blur-md text-gray-900 rounded-2xl px-4 py-2.5 shadow-xl border border-rose-100 flex items-center gap-2 z-20"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <div>
                  <span className="block text-xs font-black">100% US-Grown</span>
                  <span className="block text-[10px] text-gray-500 font-semibold">Extra-Long Staple</span>
                </div>
              </motion.div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
