import { NextRequest, NextResponse } from 'next/server';
import { carts, coupons, orders, products } from '@/lib/data';
import { calculateDiscount, calculateShipping, calculateTax } from '@/lib/calc';

export async function GET(req: NextRequest) {
  const userId = new URL(req.url).searchParams.get('userId') || 'u1';
  return NextResponse.json({ orders: orders.filter(o => o.userId === userId) });
}

export async function POST(req: NextRequest) {
  const { userId = 'u1', paymentMethod = 'COD', coupon } = await req.json();
  const items = carts[userId] || [];
  const subtotal = items.reduce((sum, item) => {
    const p = products.find(pr => pr.id === item.productId);
    return sum + (p ? p.price * item.quantity : 0);
  }, 0);
  const tax = calculateTax(subtotal);
  const shipping = calculateShipping(subtotal);
  const couponMatch = coupons.find(c => c.code === String(coupon || '').toUpperCase() && c.active);
  const discount = calculateDiscount(subtotal, couponMatch?.discountPercent || 0);
  const total = Number((subtotal + tax + shipping - discount).toFixed(2));

  const order = {
    id: `o${orders.length + 1}`,
    userId,
    items,
    status: 'Pending' as const,
    subtotal,
    tax,
    shipping,
    discount,
    total,
    paymentMethod,
    createdAt: new Date().toISOString()
  };
  orders.push(order);
  carts[userId] = [];
  return NextResponse.json(order, { status: 201 });
}
