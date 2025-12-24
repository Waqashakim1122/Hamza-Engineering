// web/app/products/page.tsx
import ProductsList from '@/components/products/ProductsList';

export default function ProductsPage() {
  return (
    <div className="products-page">
      {/* Clean Hero Section */}
      <section className="products-hero">
        <div className="products-hero__container">
          <div className="products-hero__content">
            <h1 className="products-hero__title">Our Products</h1>
            <p className="products-hero__subtitle">
              Premium industrial components engineered for exceptional performance 
              and reliability in demanding environments.
            </p>
          </div>
        </div>
      </section>
      
      {/* Main Products Section */}
      <section className="products-main">
        <div className="products-main__container">
          <div className="products-intro">
            <h2 className="products-intro__title">Engineering Excellence</h2>
            <p className="products-intro__description">
              Discover our comprehensive range of precision-engineered solutions designed 
              for the toughest industrial applications. Each product undergoes rigorous 
              quality testing to ensure maximum durability and performance.
            </p>
          </div>
          <ProductsList />
        </div>
      </section>
    </div>
  );
}