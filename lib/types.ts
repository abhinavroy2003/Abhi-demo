export type Category = 'Chocolate Sweets' | 'Indian Sweets' | 'Cakes' | 'Gift Boxes';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  category: Category;
  stock: number;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  line1: string;
  city: string;
  zip: string;
  country: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  isAdmin?: boolean;
  addresses: Address[];
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  status: 'Pending' | 'Shipped' | 'Delivered';
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  paymentMethod: 'Stripe' | 'PayPal' | 'COD';
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  active: boolean;
}
