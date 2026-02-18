import { NextRequest, NextResponse } from 'next/server';
import { coupons } from '@/lib/data';

export async function GET() {
  return NextResponse.json({ coupons });
}

export async function POST(req: NextRequest) {
  const { code, discountPercent } = await req.json();
  coupons.push({ code: String(code).toUpperCase(), discountPercent, active: true });
  return NextResponse.json({ coupons });
}
