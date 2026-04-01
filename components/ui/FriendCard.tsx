'use client'

import { memo } from 'react'
import Image from 'next/image'
import type { Friend } from '@/lib/types'

interface FriendCardProps {
  friend: Friend
}

export const FriendCard = memo(function FriendCard({ friend }: FriendCardProps) {
  const { name, color, glowColor, message, avatar, id } = friend
  
  // Jorge's card uses different styling since his color is black
  const isJorge = id === 'jorge'
  const borderColor = isJorge ? '#555555' : color
  const effectiveGlowColor = isJorge ? '#555555' : glowColor

  return (
    <div
      className="relative flex flex-col items-center gap-4 rounded-lg bg-[var(--color-surface)] p-6"
      style={{
        borderTop: `3px solid ${borderColor}`,
        boxShadow: `
          0 0 24px 4px ${effectiveGlowColor}59,
          inset 0 0 60px ${effectiveGlowColor}0D
        `,
        background: `
          radial-gradient(ellipse at center top, ${color}14 0%, transparent 70%),
          var(--color-surface)
        `,
      }}
    >
      <div
        className="relative h-16 w-16 overflow-hidden rounded-full border-2"
        style={{ borderColor: borderColor }}
      >
        <Image
          src={avatar}
          alt={`Avatar de ${name}`}
          fill
          className="object-cover"
          sizes="64px"
          onError={(e) => {
            // Fallback to placeholder on error
            const target = e.target as HTMLImageElement
            target.src = `https://picsum.photos/seed/${id}/64/64`
          }}
        />
      </div>
      
      <h3 className="font-display text-sm tracking-[0.15em] uppercase text-[var(--color-cream)]">
        {name}
      </h3>
      
      <p className="text-center font-sans text-sm leading-relaxed text-[var(--color-cream)]/80">
        {message}
      </p>
    </div>
  )
})
