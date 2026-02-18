'use client';
import { useSearchParams } from 'next/navigation';

export default function OrderConfirmationPage() {
  const params = useSearchParams();
  const orderId = params.get('orderId');
  return (
    <section className="section card card-body">
      <h1>Order Confirmed 🎉</h1>
      <p>Thank you for shopping with Sweet Delights.</p>
      <p>Your order ID: <strong>{orderId}</strong></p>
      <p>Track status from your profile order history page.</p>
    </section>
  );
}
