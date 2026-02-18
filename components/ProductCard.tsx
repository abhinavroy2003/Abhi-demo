'use client';
import Link from 'next/link';
import { Product } from '@/lib/types';

export default function ProductCard({ product }: { product: Product }) {
  const addToCart = async () => {
    await fetch('/api/cart', { method: 'POST', body: JSON.stringify({ userId: 'u1', productId: product.id, quantity: 1 }) });
    alert('Added to cart!');
  };

  const addToWishlist = async () => {
    await fetch('/api/wishlist', { method: 'POST', body: JSON.stringify({ userId: 'u1', productId: product.id }) });
    alert('Added to wishlist!');
  };

  return (
    <article className="card">
      <img src={`${product.image}?auto=format&fit=crop&w=600&q=80`} alt={product.name} />
      <div className="card-body">
        <span className="badge">{product.category}</span>
        <h3>{product.name}</h3>
        <p>${product.price.toFixed(2)} · ⭐ {product.rating}</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn" onClick={addToCart}>Add to Cart</button>
          <button className="btn outline" onClick={addToWishlist}>♥</button>
          <Link className="btn outline" href={`/product/${product.id}`}>Details</Link>
        </div>
      </div>
    </article>
  );
}
