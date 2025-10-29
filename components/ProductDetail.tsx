'use client'

import { useState } from 'react'
import { Product } from '@/types'
import Link from 'next/link'

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  
  const productImages = product.metadata?.product_images || []
  const heroImage = product.metadata?.hero_image
  const allImages = heroImage ? [heroImage, ...productImages] : productImages
  const colorOptions = product.metadata?.color_options || []
  const technicalSpecs = product.metadata?.technical_specs

  const currentImage = allImages[selectedImageIndex]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            {currentImage && (
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-apple-light">
                <img
                  src={`${currentImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                  alt={product.metadata.model_name || product.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Image Thumbnails */}
            {allImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {allImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      index === selectedImageIndex
                        ? 'border-blue-600 scale-105'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={`${image.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                      alt={`${product.metadata.model_name || product.title} - View ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">
                {product.metadata.model_name || product.title}
              </h1>
              {product.metadata.tagline && (
                <p className="text-2xl text-apple-gray">{product.metadata.tagline}</p>
              )}
            </div>

            {product.metadata.starting_price && (
              <p className="text-3xl font-semibold">From {product.metadata.starting_price}</p>
            )}

            {product.metadata.description && (
              <div
                className="text-apple-gray prose max-w-none"
                dangerouslySetInnerHTML={{ __html: product.metadata.description }}
              />
            )}

            {/* Specifications */}
            <div className="space-y-4 pt-6 border-t border-gray-200">
              {product.metadata.chip && (
                <div>
                  <h3 className="font-semibold mb-1">Chip</h3>
                  <p className="text-apple-gray">{product.metadata.chip}</p>
                </div>
              )}
              {product.metadata.display_size && (
                <div>
                  <h3 className="font-semibold mb-1">Display</h3>
                  <p className="text-apple-gray">{product.metadata.display_size}</p>
                </div>
              )}
              {product.metadata.memory_options && (
                <div>
                  <h3 className="font-semibold mb-1">Memory</h3>
                  <p className="text-apple-gray">{product.metadata.memory_options}</p>
                </div>
              )}
              {product.metadata.storage_options && (
                <div>
                  <h3 className="font-semibold mb-1">Storage</h3>
                  <p className="text-apple-gray">{product.metadata.storage_options}</p>
                </div>
              )}
              {product.metadata.battery_life && (
                <div>
                  <h3 className="font-semibold mb-1">Battery Life</h3>
                  <p className="text-apple-gray">{product.metadata.battery_life}</p>
                </div>
              )}
            </div>

            {/* Color Options */}
            {colorOptions.length > 0 && (
              <div className="pt-6 border-t border-gray-200">
                <h3 className="font-semibold mb-3">Available Colors</h3>
                <div className="flex gap-3">
                  {colorOptions.map((color, index) => (
                    <div key={index} className="text-center">
                      <div
                        className="w-12 h-12 rounded-full border-2 border-gray-300 hover:border-gray-400 transition-colors"
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                      <p className="text-xs mt-1 text-apple-gray">{color.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technical Specs */}
            {technicalSpecs && (
              <div className="pt-6 border-t border-gray-200">
                <h3 className="font-semibold mb-3">Technical Specifications</h3>
                <div className="space-y-2 text-sm">
                  {technicalSpecs.dimensions && (
                    <div className="flex justify-between">
                      <span className="text-apple-gray">Dimensions:</span>
                      <span>{technicalSpecs.dimensions}</span>
                    </div>
                  )}
                  {technicalSpecs.weight && (
                    <div className="flex justify-between">
                      <span className="text-apple-gray">Weight:</span>
                      <span>{technicalSpecs.weight}</span>
                    </div>
                  )}
                  {technicalSpecs.camera && (
                    <div className="flex justify-between">
                      <span className="text-apple-gray">Camera:</span>
                      <span>{technicalSpecs.camera}</span>
                    </div>
                  )}
                  {technicalSpecs.audio && (
                    <div className="flex justify-between">
                      <span className="text-apple-gray">Audio:</span>
                      <span>{technicalSpecs.audio}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}