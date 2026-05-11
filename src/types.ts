export type Category = 'Oversized Tees' | 'Graphic Tees' | 'Cargo Pants' | 'Slim Fit Pants' | 'Best Sellers';

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  category: Category;
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviews: Review[];
  isNew?: boolean;
  isTrending?: boolean;
  isLimited?: boolean;
}

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered';
  date: string;
  trackingNumber: string;
}
