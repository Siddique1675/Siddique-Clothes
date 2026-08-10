import { Product, BlogPost, CustomerReview } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Supima Cotton Crewneck Tee',
    category: 'Supima Cotton',
    price: 38,
    originalPrice: 48,
    rating: 4.9,
    reviewsCount: 1240,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    isBestseller: true,
    description: 'Crafted from 100% American-grown Supima cotton. Unmatched softness, rich color retention, and exceptional durability for daily elegance.',
    fabric: '100% US-Grown Supima Cotton (Extra-Long Staple)',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Coral Red', hex: '#EF4444' },
      { name: 'Crisp White', hex: '#FFFFFF' },
      { name: 'Oatmeal Beige', hex: '#E5E0D8' },
      { name: 'Midnight Navy', hex: '#1E293B' }
    ],
    inStock: true
  },
  {
    id: 'p2',
    name: 'Crimson Plush Faux-Fur Jacket',
    category: 'Outerwear',
    price: 128,
    originalPrice: 160,
    rating: 4.95,
    reviewsCount: 890,
    image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    description: 'Statement fluffy crimson red jacket inspired by runway streetwear fashion. Features ultra-soft plush fleece exterior and satiny inner lining.',
    fabric: 'Premium Plush Micro-Fleece & Satin Lining',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Ruby Red', hex: '#DC2626' },
      { name: 'Blush Pink', hex: '#F472B6' },
      { name: 'Jet Black', hex: '#111827' }
    ],
    inStock: true
  },
  {
    id: 'p3',
    name: 'Ribbed Supima Cotton Midi Dress',
    category: 'Dresses',
    price: 85,
    originalPrice: 105,
    rating: 4.8,
    reviewsCount: 612,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    description: 'A figure-flattering ribbed midi dress crafted from breathable Supima yarn. Designed with a flexible contour fit that seamlessly transitions day to night.',
    fabric: '95% Supima Cotton, 5% Elastane Ribbed Knit',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Sunset Terracotta', hex: '#C2410C' },
      { name: 'Classic Black', hex: '#1F2937' },
      { name: 'Olive Sage', hex: '#65A30D' }
    ],
    inStock: true
  },
  {
    id: 'p4',
    name: 'Supima Cotton Oversized Button-Down',
    category: 'Tops & Shirts',
    price: 64,
    originalPrice: 80,
    rating: 4.87,
    reviewsCount: 935,
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    description: 'The ultimate relaxed tailoring shirt. Made from long-staple cotton poplin with crisp pearlescent buttons and dropped shoulders.',
    fabric: '100% Supima Cotton Crisp Poplin',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sky Blue', hex: '#38BDF8' },
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Blush Rose', hex: '#FDA4AF' }
    ],
    inStock: true
  },
  {
    id: 'p5',
    name: 'Chunky Knit Supima Cardigan',
    category: 'Knitwear',
    price: 92,
    originalPrice: 115,
    rating: 4.92,
    reviewsCount: 478,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    description: 'Cozy cable-knit cardigan spun from heavy-gauge Supima cotton yarn that never pills or scratches. Features horn-textured buttons.',
    fabric: '100% Supima Cotton Heavy Cable Knit',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Cream Vanilla', hex: '#FEF3C7' },
      { name: 'Warm Terracotta', hex: '#EA580C' },
      { name: 'Charcoal Slate', hex: '#334155' }
    ],
    inStock: true
  },
  {
    id: 'p6',
    name: 'Boho Tiered Floral Summer Dress',
    category: 'Dresses',
    price: 98,
    originalPrice: 120,
    rating: 4.85,
    reviewsCount: 720,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80',
    description: 'Breezy tiered maxi dress with delicate botanical prints and adjustable waist cinch ties. Perfect for sunny escapes and outdoor gatherings.',
    fabric: '70% Supima Cotton, 30% Mulberry Silk Blend',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Coral Floral', hex: '#F87171' },
      { name: 'Emerald Botanical', hex: '#059669' }
    ],
    inStock: true
  },
  {
    id: 'p7',
    name: 'Retro Crimson Sunglasses & Silk Bandana Set',
    category: 'Accessories',
    price: 42,
    originalPrice: 55,
    rating: 4.96,
    reviewsCount: 1530,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
    isBestseller: true,
    description: 'Iconic accessory bundle featuring red oval retro sunglasses with UV400 protection paired with a matching printed 100% silk neck/head bandana.',
    fabric: 'Polycarbonate Frame + 100% Pure Mulberry Silk Bandana',
    sizes: ['One Size'],
    colors: [
      { name: 'Vibrant Red', hex: '#EF4444' },
      { name: 'Tortoise Shell', hex: '#78350F' }
    ],
    inStock: true
  },
  {
    id: 'p8',
    name: 'Supima Cotton Relaxed Jogger Lounge Set',
    category: 'Supima Cotton',
    price: 110,
    originalPrice: 140,
    rating: 4.88,
    reviewsCount: 840,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    description: 'Two-piece lounge set including a pullover hoodie and tapered drawstring joggers in brushed French terry Supima cotton.',
    fabric: '100% Supima Cotton French Terry',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Heather Grey', hex: '#9CA3AF' },
      { name: 'Sand Beige', hex: '#D1D5DB' },
      { name: 'Coral Sunset', hex: '#F87171' }
    ],
    inStock: true
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'r1',
    name: 'Sophia Martinez',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    location: 'New York, USA',
    rating: 5,
    comment: 'The Supima cotton quality is unbelievable! After 15 washes, my crimson tee still looks brand new and feels silky smooth.',
    purchasedItem: 'Supima Cotton Crewneck Tee',
    date: '2 days ago'
  },
  {
    id: 'r2',
    name: 'Emma Watson',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    location: 'London, UK',
    rating: 5,
    comment: 'Obsessed with the Crimson Plush Jacket! It is super soft, warm, and gets so many compliments whenever I wear it out.',
    purchasedItem: 'Crimson Plush Faux-Fur Jacket',
    date: '1 week ago'
  },
  {
    id: 'r3',
    name: 'Aaliyah Chen',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    location: 'California, USA',
    rating: 5,
    comment: 'The 20% discount code WEEK20 worked instantly at checkout. Fast 2-day delivery and sustainable packaging!',
    purchasedItem: 'Ribbed Supima Cotton Midi Dress',
    date: '3 days ago'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Why Supima Cotton is the World’s Finest Textile',
    category: 'Fabric Guide',
    snippet: 'Discover how extra-long staple fibers create unparalleled softness, vivid color retention, and 50% stronger garments.',
    content: `Supima cotton represents less than 1% of the cotton grown in the world. What makes Supima superior to standard cotton is the extra-long staple fiber that gives the cotton its premium properties: Strength, Softness and Color Retention.

    At Siddique Clothes, we source 100% US-grown Supima cotton directly from licensed family farms in California, Arizona, and Texas. Our garments undergo strict quality testing to ensure every seam withstands daily wear while keeping its cloud-like feel.`,
    image: 'https://images.unsplash.com/photo-1606760227091-3dd850d97f1d?auto=format&fit=crop&w=800&q=80',
    date: 'Aug 8, 2026',
    readTime: '4 min read',
    author: 'Siddique Fashion Editorial'
  },
  {
    id: 'b2',
    title: '5 Ways to Style Crimson & Coral Tones This Season',
    category: 'Style Trends',
    snippet: 'Bold reds and warm corals are taking over street style. Here is how to mix monochrome statement pieces effortlessly.',
    content: `Red is not just a color; it is an attitude. This season at Siddique Clothes, we celebrate fiery crimson fur outerwear paired with clean, minimalist white Supima tees.

    Whether you choose a pop of red via a silk bandana or go full monochrome with a plush scarlet jacket, contrast is your best friend. Pair structured denim or fluid midi skirts with bold eyewear for a retro chic vibe.`,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    date: 'Aug 5, 2026',
    readTime: '3 min read',
    author: 'Claire Vance, Chief Stylist'
  },
  {
    id: 'b3',
    title: 'The Ultimate Capsule Wardrobe Checklist for Women',
    category: 'Wardrobe Essentials',
    snippet: 'Build 30+ versatile outfits with just 10 foundational Supima cotton essentials.',
    content: `A thoughtful capsule wardrobe begins with high-grade foundational layers. A crisp white Supima button-down shirt, a ribbed midi dress, and a cable knit cardigan form the backbone of endless outfit combinations.

    Investing in high-grade natural fibers reduces environmental waste while ensuring you always look put together in seconds.`,
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80',
    date: 'Jul 28, 2026',
    readTime: '5 min read',
    author: 'Siddique Clothes Team'
  }
];
