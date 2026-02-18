import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';
import Link from 'next/link';

export default function HomePage() {
  const featured = products.filter(p => p.featured);
  return (
    <>
      <section className="hero">
        <div>
          <h1>Fresh sweets delivered to your doorstep</h1>
          <p>From Indian classics to dreamy chocolate treats—Sweet Delights brings celebrations to life.</p>
          <Link className="btn" href="/shop">Order Now</Link>
        </div>
        <div className="hero-card">
          <h3>Festival Offer</h3>
          <p>Use code <strong>SWEET10</strong> and get 10% off your first order.</p>
        </div>
      </section>

      <section className="section">
        <h2>Featured Products</h2>
        <div className="grid">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="section">
        <h2>Customer Reviews</h2>
        <div className="grid">
          <article className="card card-body"><p>“Best rasgullas I have ever had!” — Priya</p></article>
          <article className="card card-body"><p>“Fast delivery and beautiful gift packaging.” — James</p></article>
          <article className="card card-body"><p>“The pistachio cake is addictive.” — Meera</p></article>
        </div>
      </section>

      <section className="section card" style={{ padding: 20 }}>
        <h3>Subscribe to our newsletter</h3>
        <input className="input" placeholder="Enter your email" />
        <button className="btn">Subscribe</button>
      </section>
    </>
  );
}
