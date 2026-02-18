import { NextRequest, NextResponse } from 'next/server';
import { wishlists } from '@/lib/data';

export async function GET(req: NextRequest) {
  const userId = new URL(req.url).searchParams.get('userId') || 'u1';
  return NextResponse.json({ items: wishlists[userId] || [] });
}

export async function POST(req: NextRequest) {
  const { userId = 'u1', productId } = await req.json();
  wishlists[userId] = wishlists[userId] || [];
  if (!wishlists[userId].includes(productId)) wishlists[userId].push(productId);
  return NextResponse.json({ items: wishlists[userId] });
}
