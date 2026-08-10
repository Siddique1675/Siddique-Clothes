export type Category = 
  | 'All' 
  | 'Supima Cotton' 
  | 'Dresses' 
  | 'Tops & Shirts' 
  | 'Outerwear' 
  | 'Knitwear' 
  | 'Accessories';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  isNew?: boolean;
  isBestseller?: boolean;
  description: string;
  fabric: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  snippet: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  avatar: string;
  location: string;
  rating: number;
  comment: string;
  purchasedItem: string;
  date: string;
}
