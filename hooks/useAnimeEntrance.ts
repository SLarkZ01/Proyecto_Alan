'use client'

import { useEffect, useRef, type RefObject } from 'react'
import anime from 'animejs'

interface AnimeEntranceOptions {
  delay?: number
  stagger?: number
  from?: 'translateY' | 'translateX' | 'scale'
  duration?: number
  distance?: number
}

export function useAnimeEntrance<T extends HTMLElement>(
  options: AnimeEntranceOptions = {}
): RefObject<T | null> {
  const ref = useRef<T>(null)
  const hasAnimated = useRef(false)

  const {
    delay = 0,
    stagger = 0,
    from = 'translateY',
    duration = 600,
    distance = 60,
  } = options

  useEffect(() => {
    const element = ref.current
    if (!element || hasAnimated.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true

            const targets = stagger > 0 ? element.children : element

            const animationConfig: anime.AnimeParams = {
              targets,
              opacity: [0, 1],
              duration,
              delay: stagger > 0 ? anime.stagger(stagger, { start: delay }) : delay,
              easing: 'easeOutQuad',
            }

            if (from === 'translateY') {
              animationConfig.translateY = [distance, 0]
            } else if (from === 'translateX') {
              animationConfig.translateX = [distance, 0]
            } else if (from === 'scale') {
              animationConfig.scale = [0.8, 1]
            }

            anime(animationConfig)

            observer.disconnect()
          }
        })
      },
      { threshold: 0.1 }
    )

    // Set initial state
    if (stagger > 0) {
      Array.from(element.children).forEach((child) => {
        ;(child as HTMLElement).style.opacity = '0'
      })
    } else {
      element.style.opacity = '0'
    }

    observer.observe(element)

    return () => observer.disconnect()
  }, [delay, stagger, from, duration, distance])

  return ref
}
