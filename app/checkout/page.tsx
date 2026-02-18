'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const [coupon, setCoupon] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [address, setAddress] = useState('');
  const router = useRouter();

  const submitOrder = async () => {
    const res = await fetch('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ userId: 'u1', coupon, paymentMethod, address })
    });
    const data = await res.json();
    router.push(`/order-confirmation?orderId=${data.id}`);
  };

  return (
    <section className="section row">
      <form className="card card-body" onSubmit={(e) => { e.preventDefault(); submitOrder(); }}>
        <h1>Checkout</h1>
        <label>Delivery Address</label>
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} required />
        <label>Coupon</label>
        <input className="input" value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="SWEET10" />
        <label>Payment Method</label>
        <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
          <option value="COD">Cash on Delivery</option>
          <option value="Stripe">Stripe</option>
          <option value="PayPal">PayPal</option>
        </select>
        <button className="btn" type="submit">Place Order</button>
      </form>
      <aside className="card card-body">
        <h3>Secure Checkout</h3>
        <p>SSL encryption, tax + shipping auto-calculated, promo code support.</p>
      </aside>
    </section>
  );
}
