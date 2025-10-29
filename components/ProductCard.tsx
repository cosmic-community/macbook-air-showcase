import Link from 'next/link'
import { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const heroImage = product.metadata?.hero_image?.imgix_url
  const modelName = product.metadata?.model_name
  const tagline = product.metadata?.tagline
  const startingPrice = product.metadata?.starting_price

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
        {/* Product Image */}
        {heroImage && (
          <div className="relative h-80 overflow-hidden bg-apple-light">
            <img
              src={`${heroImage}?w=800&h=640&fit=crop&auto=format,compress`}
              alt={modelName || product.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        )}

        {/* Product Info */}
        <div className="p-6">
          <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
            {modelName || product.title}
          </h3>
          {tagline && (
            <p className="text-apple-gray mb-4">{tagline}</p>
          )}
          {startingPrice && (
            <p className="text-xl font-semibold">
              From {startingPrice}
            </p>
          )}
          <div className="mt-4 flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
            Learn more
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  )
}