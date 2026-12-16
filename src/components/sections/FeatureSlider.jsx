import '../../styles/features.css'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { features } from '../../data/features'

function FeatureSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const activeFeature = features[activeIndex]
  const isPaused = isHovered || isFocused

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % features.length)
  }

  const goToPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + features.length) % features.length
    )
  }

  const goToSlide = (index) => {
    setActiveIndex(index)
  }

  useEffect(() => {
    if (isPaused) return

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % features.length)
    }, 6000)

    return () => window.clearInterval(timer)
  }, [isPaused, activeIndex])

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocused(false)
    }
  }

  return (
    <div
      className="feature-slider"
      dir="rtl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={handleBlur}
    >
      {/* Image */}
      <div className="feature-slider__visual">
        <div
          className="feature-slider__image-frame"
          key={activeFeature.id}
        >
          <img
            src={activeFeature.image}
            alt={activeFeature.alt}
            className="feature-slider__image"
            draggable="false"
          />
        </div>

        {/* Slide Indicators */}
        <div className="feature-slider__indicators">
          {features.map((feature, index) => (
            <button
              key={feature.id}
              type="button"
              className={`feature-slider__dot ${
                index === activeIndex ? 'is-active' : ''
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`رفتن به اسلاید ${index + 1}: ${feature.title}`}
              aria-pressed={index === activeIndex}
            />
          ))}
        </div>
      </div>

      {/* Text Content */}
      <div className="feature-slider__content">
        <div
          className="feature-slider__content-inner"
          key={activeFeature.id}
        >
          <h3 className="feature-slider__title">
            {activeFeature.title}
          </h3>

          <ul className="feature-slider__list">
            {activeFeature.items.map((item, index) => (
              <li key={`${activeFeature.id}-${index}`}>
                <span
                  className="feature-slider__bullet"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation */}
        <div className="feature-slider__navigation">
          <button
            type="button"
            className="feature-slider__arrow"
            onClick={goToPrevious}
            aria-label="اسلاید قبلی"
          >
            <ChevronRight size={20} strokeWidth={1.8} />
          </button>

          <span className="feature-slider__counter" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')}
            <span> / </span>
            {String(features.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            className="feature-slider__arrow"
            onClick={goToNext}
            aria-label="اسلاید بعدی"
          >
            <ChevronLeft size={20} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default FeatureSlider
