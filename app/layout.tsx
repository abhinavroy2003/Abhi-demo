import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sweet Delights | Premium Sweets & Desserts',
  description: 'Order handcrafted sweets, cakes, chocolates and curated gift boxes online.',
  keywords: ['sweet shop', 'desserts', 'cakes', 'online sweets delivery']
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
