import { NextRequest, NextResponse } from 'next/server';
import { orders } from '@/lib/data';

export async function GET() {
  return NextResponse.json({ orders });
}

export async function PUT(req: NextRequest) {
  const { id, status } = await req.json();
  const order = orders.find((o) => o.id === id);
  if (!order) return NextResponse.json({ message: 'Order not found' }, { status: 404 });
  order.status = status;
  return NextResponse.json(order);
}
