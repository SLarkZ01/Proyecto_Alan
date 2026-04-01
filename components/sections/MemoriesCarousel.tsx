'use client'

import { useState, useRef, useEffect } from 'react'
import anime from 'animejs'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { MediaCard } from '@/components/ui/MediaCard'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { BIRTHDAY_CONFIG } from '@/lib/constants'

export function MemoriesCarousel() {
  const { memories } = BIRTHDAY_CONFIG
  const [activeIndex, setActiveIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const startX = useRef(0)
  const scrollLeft = useRef(0)
  const hasAnimated = useRef(false)

  // Entrance animation
  useEffect(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: '.memory-card',
              translateX: [100, 0],
              opacity: [0, 1],
              delay: anime.stagger(100),
              duration: 500,
              easing: 'easeOutQuad',
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1 }
    )

    if (carouselRef.current) {
      observer.observe(carouselRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return
    isDragging.current = true
    startX.current = e.pageX - carouselRef.current.offsetLeft
    scrollLeft.current = carouselRef.current.scrollLeft
    carouselRef.current.style.cursor = 'grabbing'
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !carouselRef.current) return
    e.preventDefault()
    const x = e.pageX - carouselRef.current.offsetLeft
    const walk = (x - startX.current) * 2
    carouselRef.current.scrollLeft = scrollLeft.current - walk
  }

  const handleMouseUp = () => {
    isDragging.current = false
    if (carouselRef.current) {
      carouselRef.current.style.cursor = 'grab'
      updateActiveIndex()
    }
  }

  const updateActiveIndex = () => {
    if (!carouselRef.current) return
    const scrollPosition = carouselRef.current.scrollLeft
    const cardWidth = 340 + 24 // card width + gap
    const newIndex = Math.round(scrollPosition / cardWidth)
    setActiveIndex(Math.min(newIndex, memories.length - 1))
  }

  const scrollToIndex = (index: number) => {
    if (!carouselRef.current) return
    const cardWidth = 340 + 24
    carouselRef.current.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth',
    })
    setActiveIndex(index)
  }

  const handlePrev = () => {
    const newIndex = Math.max(0, activeIndex - 1)
    scrollToIndex(newIndex)
  }

  const handleNext = () => {
    const newIndex = Math.min(memories.length - 1, activeIndex + 1)
    scrollToIndex(newIndex)
  }

  return (
    <section className="flex flex-col items-center gap-10 py-20">
      <SectionTitle>Momentos que nos definen</SectionTitle>

      <div className="relative w-full">
        {/* Navigation buttons */}
        <button
          onClick={handlePrev}
          disabled={activeIndex === 0}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[var(--color-gold)] p-2 text-[var(--color-bg)] transition-opacity disabled:opacity-30 md:left-4"
          aria-label="Anterior"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={handleNext}
          disabled={activeIndex === memories.length - 1}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[var(--color-gold)] p-2 text-[var(--color-bg)] transition-opacity disabled:opacity-30 md:right-4"
          aria-label="Siguiente"
        >
          <ChevronRight size={24} />
        </button>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="flex cursor-grab gap-6 overflow-x-auto px-4 pb-4 scrollbar-hide md:px-16"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onScroll={updateActiveIndex}
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {memories.map((item) => (
            <div key={item.id} style={{ scrollSnapAlign: 'start' }}>
              <MediaCard item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Indicator dots */}
      <div className="flex gap-2">
        {memories.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            className={`h-2 w-2 rounded-full transition-all ${
              index === activeIndex
                ? 'w-6 bg-[var(--color-gold)]'
                : 'bg-[var(--color-surface)]'
            }`}
            aria-label={`Ir a memoria ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
