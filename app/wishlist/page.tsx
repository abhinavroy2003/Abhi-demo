'use client';
import { useEffect, useState } from 'react';
import { products } from '@/lib/data';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    fetch('/api/wishlist?userId=u1').then(r => r.json()).then(d => setIds(d.items || []));
  }, []);

  return (
    <section className="section">
      <h1>Your Wishlist</h1>
      <div className="grid">{products.filter(p => ids.includes(p.id)).map(p => <ProductCard key={p.id} product={p} />)}</div>
    </section>
  );
}
