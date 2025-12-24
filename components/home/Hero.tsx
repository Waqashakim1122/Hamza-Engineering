import Link from 'next/link';

export default function Hero() {
  return (
    <section className="home-hero">
      <div className="home-hero__container">
        <h1 className="home-hero__title">
          Precision Engineering for Industrial Excellence
        </h1>
        <p className="home-hero__subtitle">
          Hamza Engineering delivers high-quality machined components and turnkey solutions 
          for automotive, oil & gas, and heavy machinery industries.
        </p>
        <div className="home-hero__actions">
          <Link href="/contact" className="btn btn--primary home-hero__cta-primary">
            Request a Quote
          </Link>
          <Link href="/products" className="btn btn--secondary home-hero__cta-secondary">
            View Products
          </Link>
        </div>
      </div>
    </section>
  );
}