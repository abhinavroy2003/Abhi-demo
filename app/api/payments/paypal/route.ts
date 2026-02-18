import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ message: 'PayPal order created (mock).', approvalUrl: 'https://paypal.com/checkoutnow/mock' });
}
