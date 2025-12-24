"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products, productCategories, getProductsByCategory } from '@/data/productsData';

export default function ProductsList() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter products based on category and search
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="products-section">
      <div className="products-section__container">
        
        {/* Category Filter */}
        <div className="products-filter">
          <div className="products-filter__search">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="products-filter__search-input"
            />
          </div>
          
          <div className="products-filter__categories">
            <button
              className={`category-btn ${selectedCategory === 'all' ? 'category-btn--active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All Products ({products.length})
            </button>
            {productCategories.map(category => {
              const count = getProductsByCategory(category.slug).length;
              return (
                <button
                  key={category.id}
                  className={`category-btn ${selectedCategory === category.slug ? 'category-btn--active' : ''}`}
                  onClick={() => setSelectedCategory(category.slug)}
                >
                  <span className="category-btn__icon">{category.icon}</span>
                  {category.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                {/* REAL IMAGE - Replace the emoji div */}
                <div className="product-card__image">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: 'cover' }}
                    onError={(e) => {
                      e.currentTarget.src = '/images/products/placeholder.jpg';
                    }}
                  />
                  <div className="product-card__badge">
                    {productCategories.find(cat => cat.slug === product.category)?.icon}
                  </div>
                </div>

                <div className="product-card__content">
                  <div className="product-card__category">
                    {productCategories.find(cat => cat.slug === product.category)?.name}
                  </div>
                  <h3 className="product-card__title">{product.name}</h3>
                  <p className="product-card__description">{product.shortDescription}</p>
                  
                  <div className="product-card__features">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <div key={index} className="product-card__feature">
                        ✓ {feature}
                      </div>
                    ))}
                  </div>

                  <div className="product-card__actions">
                    <Link 
                      href={`/products/${product.slug}`} 
                      className="btn btn--primary btn--sm"
                    >
                      View Details
                    </Link>
                    <Link 
                      href="/contact" 
                      className="btn btn--secondary btn--sm"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="products-empty">
              <p>No products found matching your criteria.</p>
              <button 
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="btn btn--primary"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        {filteredProducts.length > 0 && (
          <div className="products-count">
            Showing {filteredProducts.length} of {products.length} products
          </div>
        )}
      </div>
    </section>
  );
}