'use client'

import { useEffect, useRef, useMemo } from 'react'
import anime from 'animejs'
import { ChevronDown } from 'lucide-react'
import { BIRTHDAY_CONFIG } from '@/lib/constants'

export function HeroSection() {
  const { name } = BIRTHDAY_CONFIG
  const lettersRef = useRef<HTMLSpanElement[]>([])
  const hasAnimated = useRef(false)

  // Generate particles once
  const particles = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 4 + Math.random() * 6,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 10,
      color: Math.random() > 0.5 ? 'var(--color-primary)' : 'var(--color-gold)',
    }))
  }, [])

  useEffect(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true

    anime({
      targets: lettersRef.current,
      translateY: [40, 0],
      opacity: [0, 1],
      duration: 600,
      delay: anime.stagger(80),
      easing: 'easeOutQuad',
    })
  }, [])

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
      {/* Falling particles background */}
      <div className="pointer-events-none absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.left}%`,
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 text-center">
        <p className="font-display text-sm tracking-[0.3em] uppercase text-[var(--color-gold)]">
          Hoy celebramos a
        </p>

        <h1 className="font-serif text-5xl text-[var(--color-cream)] md:text-7xl lg:text-8xl">
          {name.split('').map((letter, index) => (
            <span
              key={index}
              ref={(el) => {
                if (el) lettersRef.current[index] = el
              }}
              className="hero-letter inline-block"
              style={{ opacity: 0 }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </h1>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--color-gold)]">
        <ChevronDown size={32} />
      </div>
    </section>
  )
}
