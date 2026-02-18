import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/lib/data';

export async function GET() {
  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const product = { id: `p${products.length + 1}`, ...body };
  products.push(product);
  return NextResponse.json(product, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const idx = products.findIndex(p => p.id === body.id);
  if (idx < 0) return NextResponse.json({ message: 'Not found' }, { status: 404 });
  products[idx] = { ...products[idx], ...body };
  return NextResponse.json(products[idx]);
}

export async function DELETE(req: NextRequest) {
  const id = new URL(req.url).searchParams.get('id');
  const idx = products.findIndex(p => p.id === id);
  if (idx < 0) return NextResponse.json({ message: 'Not found' }, { status: 404 });
  products.splice(idx, 1);
  return NextResponse.json({ success: true });
}
