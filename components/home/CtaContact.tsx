// web/components/home/CtaContact.tsx
import Link from 'next/link';

export default function CtaContact() {
  return (
    <section className="cta-contact">
      <div className="cta-contact__container">
        <h2 className="cta-contact__title">Ready for Industrial-Grade Solutions?</h2>
        <p className="cta-contact__subtitle">
          From precision machining to complete production lines, our engineering team 
          delivers custom solutions that meet the toughest industrial standards.
        </p>
        
        <div className="cta-contact__actions">
          <Link href="/contact" className="cta-contact__btn cta-contact__btn--primary">
            Get Your Custom Quote
          </Link>
          <Link href="/services" className="cta-contact__btn cta-contact__btn--secondary">
            Explore Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}