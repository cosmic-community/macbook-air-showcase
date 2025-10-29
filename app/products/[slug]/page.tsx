// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getProductBySlug, getProducts } from '@/lib/cosmic'
import { Product } from '@/types'
import ProductDetail from '@/components/ProductDetail'

export async function generateStaticParams() {
  const products = await getProducts()
  
  return products.map((product: any) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  
  if (!product) {
    return {
      title: 'Product Not Found',
    }
  }

  const productData = product as Product

  return {
    title: `${productData.metadata.model_name} - MacBook Air`,
    description: productData.metadata.tagline || productData.metadata.description?.replace(/<[^>]*>/g, '').substring(0, 160),
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  return <ProductDetail product={product as Product} />
}