import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ message: 'Stripe session created (mock).', checkoutUrl: 'https://stripe.com/pay/mock' });
}
