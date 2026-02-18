import { NextRequest, NextResponse } from 'next/server';
import { carts } from '@/lib/data';

export async function GET(req: NextRequest) {
  const userId = new URL(req.url).searchParams.get('userId') || 'u1';
  return NextResponse.json({ items: carts[userId] || [] });
}

export async function POST(req: NextRequest) {
  const { userId = 'u1', productId, quantity = 1 } = await req.json();
  if (!productId) return NextResponse.json({ message: 'productId is required' }, { status: 400 });
  carts[userId] = carts[userId] || [];
  const found = carts[userId].find((i) => i.productId === productId);
  if (found) found.quantity += quantity;
  else carts[userId].push({ productId, quantity });
  return NextResponse.json({ items: carts[userId] });
}

export async function PUT(req: NextRequest) {
  const { userId = 'u1', productId, quantity } = await req.json();
  carts[userId] = (carts[userId] || []).map(item => item.productId === productId ? { ...item, quantity } : item);
  return NextResponse.json({ items: carts[userId] });
}

export async function DELETE(req: NextRequest) {
  const params = new URL(req.url).searchParams;
  const userId = params.get('userId') || 'u1';
  const productId = params.get('productId');
  carts[userId] = (carts[userId] || []).filter(i => i.productId !== productId);
  return NextResponse.json({ items: carts[userId] });
}
