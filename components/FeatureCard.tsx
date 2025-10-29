import { Feature } from '@/types'

interface FeatureCardProps {
  feature: Feature
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const featureImage = feature.metadata?.feature_image?.imgix_url
  const featureIcon = feature.metadata?.feature_icon?.imgix_url
  const featureTitle = feature.metadata?.feature_title
  const description = feature.metadata?.description

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Feature Image */}
      {featureImage && (
        <div className="relative h-48 overflow-hidden bg-apple-light">
          <img
            src={`${featureImage}?w=800&h=480&fit=crop&auto=format,compress`}
            alt={featureTitle || feature.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      )}

      {/* Feature Content */}
      <div className="p-6">
        {/* Feature Icon */}
        {featureIcon && !featureImage && (
          <div className="mb-4">
            <img
              src={`${featureIcon}?w=200&h=200&fit=crop&auto=format,compress`}
              alt={featureTitle || feature.title}
              className="w-16 h-16 object-contain"
            />
          </div>
        )}

        <h4 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">
          {featureTitle || feature.title}
        </h4>

        {description && (
          <div
            className="text-apple-gray prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}
      </div>
    </div>
  )
}