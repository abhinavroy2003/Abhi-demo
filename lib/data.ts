import { Coupon, Product, User, Order, Category } from './types';
import bcrypt from 'bcryptjs';

export const categories: Category[] = ['Chocolate Sweets', 'Indian Sweets', 'Cakes', 'Gift Boxes'];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Royal Gulab Jamun Box',
    description: 'Soft, syrup-soaked gulab jamuns prepared with premium khoya.',
    price: 14.99,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7',
    category: 'Indian Sweets',
    stock: 120,
    featured: true
  },
  {
    id: 'p2',
    name: 'Chocolate Truffle Bites',
    description: 'Rich cocoa truffles with roasted almonds and silky ganache.',
    price: 11.5,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834',
    category: 'Chocolate Sweets',
    stock: 85,
    featured: true
  },
  {
    id: 'p3',
    name: 'Rose Pistachio Cake',
    description: 'A floral sponge cake layered with rose cream and pistachios.',
    price: 28,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81',
    category: 'Cakes',
    stock: 40,
    featured: true
  },
  {
    id: 'p4',
    name: 'Celebration Gift Hamper',
    description: 'Luxury gift box with assorted sweets and handcrafted chocolates.',
    price: 34,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1481391243133-f96216dcb5d2',
    category: 'Gift Boxes',
    stock: 25
  }
];

export const users: User[] = [
  {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@sweetdelights.com',
    passwordHash: bcrypt.hashSync('Admin@123', 10),
    isAdmin: true,
    addresses: []
  }
];

export const carts: Record<string, { productId: string; quantity: number }[]> = {};
export const wishlists: Record<string, string[]> = {};

export const coupons: Coupon[] = [
  { code: 'SWEET10', discountPercent: 10, active: true },
  { code: 'FESTIVE15', discountPercent: 15, active: true }
];

export const orders: Order[] = [];
