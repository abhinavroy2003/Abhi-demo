import { NextRequest, NextResponse } from 'next/server';
import { categories } from '@/lib/data';

export async function GET() {
  return NextResponse.json({ categories });
}

export async function POST(req: NextRequest) {
  const { name } = await req.json();
  categories.push(name as (typeof categories)[number]);
  return NextResponse.json({ categories });
}
