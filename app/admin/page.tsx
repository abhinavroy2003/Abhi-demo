'use client';
import { useEffect, useState } from 'react';

export default function AdminDashboardPage() {
  const [analytics, setAnalytics] = useState({ revenue: 0, orders: 0, pending: 0 });

  useEffect(() => {
    fetch('/api/admin/analytics').then(r => r.json()).then(setAnalytics);
  }, []);

  return (
    <section className="section">
      <h1>Admin Dashboard</h1>
      <div className="grid">
        <article className="card card-body"><h3>Total Revenue</h3><p>${analytics.revenue.toFixed(2)}</p></article>
        <article className="card card-body"><h3>Total Orders</h3><p>{analytics.orders}</p></article>
        <article className="card card-body"><h3>Pending Orders</h3><p>{analytics.pending}</p></article>
      </div>
      <div className="row" style={{ marginTop: 20 }}>
        <div className="card card-body">
          <h3>Manage Products / Categories / Discounts</h3>
          <p>Use API routes for CRUD: /api/admin/products, /api/admin/categories, /api/admin/discounts</p>
        </div>
        <div className="card card-body">
          <h3>Manage Orders</h3>
          <p>Update statuses (Pending, Shipped, Delivered) via /api/admin/orders.</p>
        </div>
      </div>
    </section>
  );
}
