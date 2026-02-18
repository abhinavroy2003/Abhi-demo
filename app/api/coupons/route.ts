import { NextRequest, NextResponse } from 'next/server';
import { coupons } from '@/lib/data';

export async function POST(req: NextRequest) {
  const { code } = await req.json();
  const coupon = coupons.find(c => c.code === String(code).toUpperCase() && c.active);
  if (!coupon) return NextResponse.json({ valid: false }, { status: 404 });
  return NextResponse.json({ valid: true, coupon });
}
