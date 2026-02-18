import { products } from '@/lib/data';
import Link from 'next/link';

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) return <p>Product not found.</p>;

  return (
    <section className="section row">
      <img src={`${product.image}?auto=format&fit=crop&w=900&q=80`} alt={product.name} style={{ width: '100%', borderRadius: 18 }} />
      <div className="card card-body">
        <span className="badge">{product.category}</span>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <p><strong>${product.price.toFixed(2)}</strong> · ⭐ {product.rating}</p>
        <p>In Stock: {product.stock}</p>
        <Link href="/cart" className="btn">Buy Now</Link>
      </div>
    </section>
  );
}
