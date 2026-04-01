'use client'

import { useRef, useEffect, memo } from 'react'
import anime from 'animejs'

interface CountdownUnitProps {
  value: number
  label: string
}

export const CountdownUnit = memo(function CountdownUnit({
  value,
  label,
}: CountdownUnitProps) {
  const numberRef = useRef<HTMLSpanElement>(null)
  const prevValueRef = useRef(value)

  useEffect(() => {
    if (prevValueRef.current !== value && numberRef.current) {
      anime({
        targets: numberRef.current,
        rotateX: [0, -90, 0],
        duration: 300,
        easing: 'easeInOutQuad',
      })
    }
    prevValueRef.current = value
  }, [value])

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative flex h-20 w-20 items-center justify-center rounded-lg border-2 border-[var(--color-gold)] bg-[var(--color-surface)] md:h-24 md:w-24"
        style={{ perspective: '200px' }}
      >
        <span
          ref={numberRef}
          className="font-serif text-4xl text-[var(--color-cream)] md:text-5xl"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="font-display text-xs tracking-[0.2em] uppercase text-[var(--color-gold)]">
        {label}
      </span>
    </div>
  )
})
