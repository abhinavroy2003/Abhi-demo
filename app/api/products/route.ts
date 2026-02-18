import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/lib/data';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q')?.toLowerCase() || '';
  const category = searchParams.get('category');
  const maxPrice = Number(searchParams.get('maxPrice') || 9999);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(q) &&
    (!category || p.category === category) &&
    p.price <= maxPrice
  );

  return NextResponse.json({ products: filtered });
}
