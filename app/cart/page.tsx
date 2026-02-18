'use client';
import { useEffect, useMemo, useState } from 'react';
import { products } from '@/lib/data';
import Link from 'next/link';

interface Item { productId: string; quantity: number }

export default function CartPage() {
  const [items, setItems] = useState<Item[]>([]);

  const load = async () => {
    const res = await fetch('/api/cart?userId=u1');
    const data = await res.json();
    setItems(data.items || []);
  };

  useEffect(() => { load(); }, []);

  const subtotal = useMemo(() => items.reduce((sum, item) => {
    const p = products.find(pr => pr.id === item.productId);
    return sum + (p ? p.price * item.quantity : 0);
  }, 0), [items]);

  const updateQty = async (productId: string, quantity: number) => {
    await fetch('/api/cart', { method: 'PUT', body: JSON.stringify({ userId: 'u1', productId, quantity }) });
    load();
  };

  const remove = async (productId: string) => {
    await fetch(`/api/cart?userId=u1&productId=${productId}`, { method: 'DELETE' });
    load();
  };

  return (
    <section className="section row">
      <div>
        <h1>Your Cart</h1>
        {items.map((item) => {
          const p = products.find(pr => pr.id === item.productId);
          if (!p) return null;
          return (
            <article key={item.productId} className="card card-body" style={{ marginBottom: 12 }}>
              <h3>{p.name}</h3>
              <p>${p.price.toFixed(2)}</p>
              <input type="number" min={1} value={item.quantity} onChange={(e) => updateQty(item.productId, Number(e.target.value))} />
              <button className="btn outline" onClick={() => remove(item.productId)}>Remove</button>
            </article>
          );
        })}
      </div>
      <aside className="card card-body" style={{ height: 'fit-content' }}>
        <h3>Order Summary</h3>
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <Link href="/checkout" className="btn">Proceed to Checkout</Link>
      </aside>
    </section>
  );
}
