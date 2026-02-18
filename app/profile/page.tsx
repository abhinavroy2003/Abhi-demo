'use client';
import { useEffect, useState } from 'react';

export default function ProfilePage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/orders?userId=u1').then(r => r.json()).then(d => setOrders(d.orders || []));
  }, []);

  return (
    <section className="section row">
      <div className="card card-body">
        <h1>User Profile</h1>
        <p>Name: Demo User</p>
        <p>Email: demo@sweetdelights.com</p>
        <h3>Saved Addresses</h3>
        <ul>
          <li>Home - 221B Baker Street, Mumbai, 400001</li>
          <li>Office - BKC Plaza, Mumbai, 400051</li>
        </ul>
      </div>
      <div className="card card-body">
        <h3>Order History</h3>
        {orders.map(o => <p key={o.id}>#{o.id} — {o.status} — ${o.total}</p>)}
      </div>
    </section>
  );
}
