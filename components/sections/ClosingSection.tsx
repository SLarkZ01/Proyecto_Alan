'use client'

import { useAnimeEntrance } from '@/hooks/useAnimeEntrance'
import { BIRTHDAY_CONFIG } from '@/lib/constants'

export function ClosingSection() {
  const { fromMessage, friends } = BIRTHDAY_CONFIG
  const sectionRef = useAnimeEntrance<HTMLElement>({
    from: 'translateY',
    distance: 40,
    duration: 800,
  })

  return (
    <section
      ref={sectionRef}
      className="flex min-h-screen flex-col items-center justify-center gap-8 px-4 py-20"
    >
      {/* Decorative quote mark */}
      <span
        className="font-serif text-[150px] leading-none text-[var(--color-primary)] md:text-[200px]"
        aria-hidden="true"
      >
        {'"'}
      </span>

      {/* Message */}
      <p className="max-w-2xl text-center font-sans text-xl leading-relaxed text-[var(--color-cream)] md:text-2xl">
        Cada momento contigo es un regalo. Gracias por ser parte de nuestras vidas y por llenarlas de alegría, risas y memorias inolvidables.
      </p>

      {/* From message */}
      <p className="font-display text-sm tracking-[0.2em] uppercase text-[var(--color-gold)]">
        {fromMessage}
      </p>

      {/* Friend color dots signature */}
      <div className="flex items-center gap-3">
        {friends.map((friend) => (
          <div
            key={friend.id}
            className="h-3 w-3 rounded-full"
            style={{
              backgroundColor: friend.id === 'jorge' ? '#555555' : friend.color,
              boxShadow: `0 0 8px ${friend.id === 'jorge' ? '#555555' : friend.glowColor}80`,
            }}
            title={friend.name}
          />
        ))}
      </div>
    </section>
  )
}
