// web/app/products/[slug]/page.tsx
import { notFound } from 'next/navigation';
import ProductDetail from '@/components/products/ProductDetail';
import { getProductBySlug } from '@/data/productsData';

// Generate static paths for all products
export async function generateStaticParams() {
  const { products } = await import('@/data/productsData');
  return products.map((product) => ({
    slug: product.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // Await the params
  const { getProductBySlug } = await import('@/data/productsData');
  const product = getProductBySlug(slug);
  
  if (!product) {
    return {
      title: 'Product Not Found | Hamza Engineering',
    };
  }

  return {
    title: `${product.name} | Hamza Engineering`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // Await the params
  const { getProductBySlug } = await import('@/data/productsData');
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}