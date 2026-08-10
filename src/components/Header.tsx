import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, Sparkles, User, Truck } from 'lucide-react';
import { CartItem, Product } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cart: CartItem[];
  wishlist: Product[];
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenMembership: () => void;
  onOpenOrderStatus: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cart,
  wishlist,
  onOpenCart,
  onOpenWishlist,
  onOpenMembership,
  onOpenOrderStatus,
  searchQuery,
  setSearchQuery,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'deals', label: 'Deals' },
    { id: 'about', label: 'About Us', badge: 'NEW' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
    
    // Smooth scroll to section if needed
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-sm transition-all">
      {/* Top Discount Notification Bar */}
      <div className="bg-gradient-to-r from-red-600 via-rose-500 to-red-600 text-white text-xs py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
        <span>Use code <strong className="bg-white/20 px-1.5 py-0.5 rounded text-yellow-200 font-bold">WEEK20</strong> for 20% OFF your entire order + Free Express Shipping!</span>
        <button 
          onClick={onOpenMembership}
          className="underline hover:text-yellow-200 ml-2 cursor-pointer font-semibold transition"
        >
          Claim Offer
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo with Dress Silhouette */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              {/* Silhouette Dress Logo SVG */}
              <svg className="w-6 h-6 fill-current text-white" viewBox="0 0 24 24">
                <path d="M12 2C10.5 2 9.5 3 9.5 4.5C9.5 5.5 10 6.2 10.8 6.7L8 10C7.5 10.5 7 11.5 7.5 12.5L9 21C9.2 21.6 9.8 22 10.5 22H13.5C14.2 22 14.8 21.6 15 21L16.5 12.5C17 11.5 16.5 10.5 16 10L13.2 6.7C14 6.2 14.5 5.5 14.5 4.5C14.5 3 13.5 2 12 2ZM12 4C12.3 4 12.5 4.2 12.5 4.5C12.5 4.8 12.3 5 12 5C11.7 5 11.5 4.8 11.5 4.5C11.5 4.2 11.7 4 12 4Z" />
              </svg>
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-gray-900 group-hover:text-red-500 transition-colors">
                Siddique Clothes
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-red-500 -mt-1">
                Supima Cotton Couture
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative text-base font-semibold transition-colors duration-200 py-1 flex items-center gap-1.5 cursor-pointer ${
                    isActive ? 'text-gray-900 font-bold' : 'text-gray-600 hover:text-red-500'
                  }`}
                >
                  {item.label}
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider bg-red-500 text-white rounded-md shadow-xs">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-500 rounded-full animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center space-x-4">
            
            {/* Search Toggle */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="flex items-center bg-gray-100 rounded-full px-3 py-1.5 shadow-inner">
                  <Search className="w-4 h-4 text-gray-400 mr-2" />
                  <input
                    type="text"
                    placeholder="Search Supima, dresses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent text-sm text-gray-800 outline-none w-36 sm:w-48"
                    autoFocus
                  />
                  <button 
                    onClick={() => setIsSearchOpen(false)}
                    className="text-gray-400 hover:text-gray-600 ml-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2.5 text-gray-700 hover:text-red-500 hover:bg-rose-50 rounded-full transition"
                  title="Search products"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Wishlist Icon */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 text-gray-700 hover:text-red-500 hover:bg-rose-50 rounded-full transition"
              title="Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 text-gray-700 hover:text-red-500 hover:bg-rose-50 rounded-full transition flex items-center gap-1.5"
              title="Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1.5 -right-2 bg-yellow-400 text-gray-900 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              </div>
              {cartTotal > 0 && (
                <span className="hidden sm:inline-block text-xs font-extrabold text-gray-900 ml-1">
                  ${cartTotal.toFixed(0)}
                </span>
              )}
            </button>

            {/* Track Order Button */}
            <button
              onClick={onOpenOrderStatus}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-gray-700 bg-gray-100 hover:bg-red-500 hover:text-white rounded-full transition shadow-xs cursor-pointer border border-gray-200"
              title="Track Your Order"
            >
              <Truck className="w-3.5 h-3.5 text-red-500 group-hover:text-white" />
              <span>Track Order</span>
            </button>

            {/* Member Sign In Button */}
            <button
              onClick={onOpenMembership}
              className="hidden lg:flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-red-600 bg-rose-50 hover:bg-red-500 hover:text-white rounded-full transition shadow-xs cursor-pointer border border-rose-200"
            >
              <User className="w-3.5 h-3.5" />
              <span>Join 20% Off</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-red-500 rounded-lg"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-rose-100 bg-white">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-2.5 text-base font-semibold rounded-lg transition ${
                    activeTab === item.id
                      ? 'bg-red-50 text-red-600 font-bold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-[10px] font-black bg-red-500 text-white rounded">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
              <div className="pt-2 px-4">
                <button
                  onClick={() => {
                    onOpenMembership();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 bg-red-500 text-white font-bold rounded-full shadow-md text-center"
                >
                  Sign Up For 20% Off Coupon
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
