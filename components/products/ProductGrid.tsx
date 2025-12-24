// web/components/product/ProductGrid.tsx
export default function ProductGrid() {
  // Temporary mock data – will connect to CMS in Phase 5
  const products = [
    { id: 1, name: 'CNC Machined Housings', category: 'Machining' },
    { id: 2, name: 'Hydraulic Manifolds', category: 'Fluid Systems' },
    { id: 3, name: 'Structural Frames', category: 'Fabrication' },
    { id: 4, name: 'Shaft Assemblies', category: 'Precision Parts' },
  ];

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p className="product-category">{product.category}</p>
          <a href="/contact" className="btn btn--primary btn--sm">Inquire</a>
        </div>
      ))}
    </div>
  );
}