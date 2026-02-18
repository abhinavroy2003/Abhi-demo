'use client';
import { useMemo, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { categories, products } from '@/lib/data';

export default function ShopPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(100);

  const filtered = useMemo(() => products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (selectedCategory === 'All' || p.category === selectedCategory) &&
    p.price <= maxPrice
  ), [search, selectedCategory, maxPrice]);

  return (
    <section className="section">
      <h1>Shop Sweets</h1>
      <div className="row">
        <div>
          <input className="input" placeholder="Search sweets..." value={search} onChange={e => setSearch(e.target.value)} />
          <div className="grid">{filtered.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
        <aside className="card card-body" style={{ height: 'fit-content' }}>
          <h3>Filters</h3>
          <label>Category</label>
          <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
            <option>All</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <label>Max Price: ${maxPrice}</label>
          <input type="range" min={5} max={100} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
        </aside>
      </div>
    </section>
  );
}
