import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Oversized Cyber Tee',
    price: 49.99,
    description: 'A premium heavy-weight cotton t-shirt with a futuristic cyber-punk inspired graphic. Boxy fit for maximum comfort and style.',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000'
    ],
    category: 'Oversized Tees',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Matte Black', hex: '#000000' },
      { name: 'Pure White', hex: '#FFFFFF' }
    ],
    rating: 4.8,
    reviews: [
      { id: 'r1', user: 'Alex J.', rating: 5, comment: 'Best fit I have ever found. High quality fabric.', date: '2024-03-01' }
    ],
    isNew: true,
    isTrending: true
  },
  {
    id: '2',
    name: 'Tactical Cargo Pants',
    price: 89.99,
    description: 'Urban tactical pants with multi-pocket design. Made from durable ripstop fabric with a modern tapered fit.',
    images: [
      'https://images.unsplash.com/photo-1624371414361-e6e0ed2335f6?q=80&w=1000',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000'
    ],
    category: 'Cargo Pants',
    sizes: ['30', '32', '34', '36'],
    colors: [
      { name: 'Dark Charcoal', hex: '#333333' },
      { name: 'Neon Green Accents', hex: '#111111' }
    ],
    rating: 4.9,
    reviews: [],
    isNew: true,
    isLimited: true
  },
  {
    id: '3',
    name: 'SLAY Logo Graphic Tee',
    price: 39.99,
    description: 'Iconic SLAY logo on the chest. Soft-touch premium cotton with a slightly structured fit.',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000'
    ],
    category: 'Graphic Tees',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Matte Black', hex: '#000000' }
    ],
    rating: 4.7,
    reviews: [],
    isTrending: true
  },
  {
    id: '4',
    name: 'Slim Urban Joggers',
    price: 74.99,
    description: 'Luxury joggers with a tailored silhouette. Perfect for high-end streetwear looks.',
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000'
    ],
    category: 'Slim Fit Pants',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Electric Blue', hex: '#0000FF' },
      { name: 'Matte Black', hex: '#000000' }
    ],
    rating: 4.5,
    reviews: [],
    isNew: false
  }
];
