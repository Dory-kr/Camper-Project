import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Home',
  description: 'Campers of your dreams. You can find everything you want in our catalog.',
};

export default function HomePage() {
  return (
    <section className="hero">
      <div className="container">
        <h1 className="hero__title">Campers of your dreams</h1>
        <p className="hero__text">You can find everything you want in our catalog</p>
        <Link href="/catalog" className="btn btn--primary">
          View Now
        </Link>
      </div>
    </section>
  );
}