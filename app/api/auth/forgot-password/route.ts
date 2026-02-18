import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  if (!email) return NextResponse.json({ message: 'Email is required' }, { status: 400 });
  return NextResponse.json({ message: `Reset link generated for ${email} (mock).` });
}
