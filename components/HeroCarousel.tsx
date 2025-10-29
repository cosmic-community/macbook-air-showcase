'use client'

import { useState, useEffect } from 'react'
import { HeroSection } from '@/types'
import Link from 'next/link'

interface HeroCarouselProps {
  sections: HeroSection[]
}

export default function HeroCarousel({ sections }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (sections.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sections.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [sections.length])

  if (!sections || sections.length === 0) {
    return null
  }

  const currentSection = sections[currentIndex]
  if (!currentSection) {
    return null
  }

  return (
    <div className="relative w-full h-[90vh] min-h-[600px] overflow-hidden">
      {sections.map((section, index) => {
        const isActive = index === currentIndex
        const backgroundImage = section.metadata?.background_image?.imgix_url
        const textColor = section.metadata?.text_color || '#1d1d1f'

        return (
          <div
            key={section.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image */}
            {backgroundImage && (
              <div className="absolute inset-0">
                <img
                  src={`${backgroundImage}?w=2400&h=1350&fit=crop&auto=format,compress`}
                  alt={section.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>
            )}

            {/* Content */}
            <div className="relative z-20 h-full flex items-center justify-center px-4">
              <div className="text-center max-w-4xl animate-fade-in">
                <h1
                  className="text-5xl md:text-7xl font-bold mb-4"
                  style={{ color: textColor }}
                >
                  {section.metadata.headline}
                </h1>
                {section.metadata.subheadline && (
                  <p
                    className="text-2xl md:text-3xl mb-8"
                    style={{ color: textColor }}
                  >
                    {section.metadata.subheadline}
                  </p>
                )}
                {section.metadata.cta_text && section.metadata.cta_link && (
                  <Link
                    href={section.metadata.cta_link}
                    className="inline-block px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors"
                  >
                    {section.metadata.cta_text}
                  </Link>
                )}
              </div>
            </div>
          </div>
        )
      })}

      {/* Indicators */}
      {sections.length > 1 && (
        <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center gap-2">
          {sections.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-white w-8' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}