import { NextResponse } from 'next/server';
import { orders } from '@/lib/data';

export async function GET() {
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pending = orders.filter(o => o.status === 'Pending').length;
  return NextResponse.json({ revenue, orders: orders.length, pending });
}
