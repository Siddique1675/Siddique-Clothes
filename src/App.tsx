import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ShopCatalog } from './components/ShopCatalog';
import { AboutSupimaSection } from './components/AboutSupimaSection';
import { DealsSection } from './components/DealsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BlogSection } from './components/BlogSection';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { MembershipModal } from './components/MembershipModal';
import { ContactModal } from './components/ContactModal';
import { OrderStatusModal } from './components/OrderStatusModal';
import { Footer } from './components/Footer';

import { PRODUCTS } from './data/products';
import { CartItem, Category, Product } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart & Wishlist local state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);

  // Modals & Drawers state
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isMembershipOpen, setIsMembershipOpen] = useState<boolean>(false);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [isOrderStatusOpen, setIsOrderStatusOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Nav handler with scroll
  const handleNavChange = (tabId: string) => {
    setActiveTab(tabId);
    if (tabId === 'contact') {
      setIsContactOpen(true);
      return;
    }
    const section = document.getElementById(tabId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Add to Cart
  const handleAddToCart = (
    product: Product,
    selectedSize: string = 'M',
    selectedColor: string = 'Standard',
    quantity: number = 1
  ) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }

      return [...prev, { product, selectedSize, selectedColor, quantity }];
    });
  };

  // Update Cart Quantity
  const handleUpdateCartQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].quantity = newQty;
      }
      return updated;
    });
  };

  // Remove item from Cart
  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // Wishlist toggle
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Move wishlist item to cart
  const handleMoveWishlistToCart = (product: Product) => {
    handleAddToCart(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Standard', 1);
    handleToggleWishlist(product);
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  const handleHeroCategorySelect = (cat: Category) => {
    setSelectedCategory(cat);
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased selection:bg-red-500 selection:text-white flex flex-col justify-between">
      
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleNavChange}
        cart={cart}
        wishlist={wishlist}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenMembership={() => setIsMembershipOpen(true)}
        onOpenOrderStatus={() => setIsOrderStatusOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={(q) => {
          setSearchQuery(q);
          if (q.trim() !== '') {
            const shopEl = document.getElementById('shop');
            if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />

      <main className="flex-1 space-y-4">
        
        {/* Main Hero Section matching user screenshot */}
        <div id="home">
          <HeroSection
            onSelectCategory={handleHeroCategorySelect}
            onShopNowClick={() => {
              const shopEl = document.getElementById('shop');
              if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
            }}
            onSignUpClick={() => setIsMembershipOpen(true)}
          />
        </div>

        {/* Weekly Promo & Coupon Section */}
        <DealsSection />

        {/* Interactive Product Catalog */}
        <ShopCatalog
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={handleAddToCart}
        />

        {/* Supima Quality & Brand Story */}
        <AboutSupimaSection />

        {/* Verified Customer Testimonials */}
        <TestimonialsSection />

        {/* Fashion Blog & Care Guides */}
        <BlogSection />

      </main>

      {/* Footer */}
      <Footer
        onNavClick={handleNavChange}
        onOpenMembership={() => setIsMembershipOpen(true)}
        onOpenOrderStatus={() => setIsOrderStatusOpen(true)}
      />

      {/* Quick View Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={quickViewProduct ? wishlist.some((p) => p.id === quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        onOpenOrderStatus={() => setIsOrderStatusOpen(true)}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToCart={handleMoveWishlistToCart}
      />

      {/* Membership Signup Pop-up */}
      <MembershipModal
        isOpen={isMembershipOpen}
        onClose={() => setIsMembershipOpen(false)}
      />

      {/* Contact Support Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* Order Status & Real-time Tracking Modal */}
      <OrderStatusModal
        isOpen={isOrderStatusOpen}
        onClose={() => setIsOrderStatusOpen(false)}
      />

    </div>
  );
}
