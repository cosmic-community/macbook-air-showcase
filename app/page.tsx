import { getHeroSections, getFeaturedProducts, getFeatures } from '@/lib/cosmic'
import { HeroSection, Product, Feature } from '@/types'
import HeroCarousel from '@/components/HeroCarousel'
import ProductGrid from '@/components/ProductGrid'
import FeatureShowcase from '@/components/FeatureShowcase'

export const revalidate = 60 // Revalidate every 60 seconds

export default async function Home() {
  const [heroSections, products, features] = await Promise.all([
    getHeroSections(),
    getFeaturedProducts(),
    getFeatures(),
  ])

  return (
    <div className="flex flex-col">
      {/* Hero Sections */}
      {heroSections.length > 0 && (
        <HeroCarousel sections={heroSections as HeroSection[]} />
      )}

      {/* Featured Products */}
      {products.length > 0 && (
        <section className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fade-in">
              Choose your MacBook Air
            </h2>
            <p className="text-xl text-apple-gray text-center mb-12 max-w-3xl mx-auto">
              Available in two sizes. Supercharged by M2. Impossibly thin and light.
            </p>
            <ProductGrid products={products as Product[]} />
          </div>
        </section>
      )}

      {/* Features Showcase */}
      {features.length > 0 && (
        <section className="py-20 px-4 bg-apple-light">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fade-in">
              Designed to make a difference
            </h2>
            <p className="text-xl text-apple-gray text-center mb-12 max-w-3xl mx-auto">
              Every element of MacBook Air is designed to deliver incredible performance in an ultraportable design.
            </p>
            <FeatureShowcase features={features as Feature[]} />
          </div>
        </section>
      )}
    </div>
  )
}