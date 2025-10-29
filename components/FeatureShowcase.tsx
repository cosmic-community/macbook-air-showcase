'use client'

import { Feature } from '@/types'
import FeatureCard from '@/components/FeatureCard'

interface FeatureShowcaseProps {
  features: Feature[]
}

export default function FeatureShowcase({ features }: FeatureShowcaseProps) {
  if (!features || features.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-apple-gray">No features available</p>
      </div>
    )
  }

  // Group features by category
  const groupedFeatures = features.reduce((acc, feature) => {
    const categoryKey = feature.metadata?.category?.key || 'other'
    if (!acc[categoryKey]) {
      acc[categoryKey] = []
    }
    acc[categoryKey].push(feature)
    return acc
  }, {} as Record<string, Feature[]>)

  const categoryOrder = ['performance', 'design', 'display', 'battery', 'connectivity']
  const categoryLabels: Record<string, string> = {
    performance: 'Performance',
    design: 'Design',
    display: 'Display',
    battery: 'Battery',
    connectivity: 'Connectivity',
  }

  return (
    <div className="space-y-16">
      {categoryOrder
        .filter(categoryKey => {
          const categoryFeatures = groupedFeatures[categoryKey]
          return categoryFeatures && categoryFeatures.length > 0
        })
        .map((categoryKey) => {
          const categoryFeatures = groupedFeatures[categoryKey]
          
          if (!categoryFeatures) {
            return null
          }

          return (
            <div key={categoryKey} id="features">
              <h3 className="text-3xl font-bold mb-8 text-center">
                {categoryLabels[categoryKey] || categoryKey}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryFeatures.map((feature) => (
                  <FeatureCard key={feature.id} feature={feature} />
                ))}
              </div>
            </div>
          )
        })}
    </div>
  )
}