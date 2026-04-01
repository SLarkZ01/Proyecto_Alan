'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { Play, Pause } from 'lucide-react'
import type { MediaItem } from '@/lib/types'

interface MediaCardProps {
  item: MediaItem
}

export function MediaCard({ item }: MediaCardProps) {
  const { type, src, caption, id } = item

  if (type === 'image') {
    return <ImageCard src={src} caption={caption} id={id} />
  }

  if (type === 'video') {
    return <VideoCard src={src} caption={caption} />
  }

  if (type === 'audio') {
    return <AudioCard src={src} caption={caption} />
  }

  return null
}

function ImageCard({ src, caption, id }: { src: string; caption: string; id: string }) {
  const [isHovered, setIsHovered] = useState(false)
  const [imgError, setImgError] = useState(false)

  const imageSrc = imgError ? `https://picsum.photos/seed/${id}/340/260` : src

  return (
    <div
      className="memory-card relative h-[260px] w-[340px] flex-shrink-0 overflow-hidden rounded-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={imageSrc}
        alt={caption}
        fill
        className="object-cover transition-transform duration-300"
        style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
        sizes="340px"
        onError={() => setImgError(true)}
      />
      <div
        className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-4 transition-opacity duration-300"
        style={{ opacity: isHovered ? 1 : 0 }}
      >
        <p className="font-sans text-sm text-[var(--color-cream)]">{caption}</p>
      </div>
    </div>
  )
}

function VideoCard({ src, caption }: { src: string; caption: string }) {
  return (
    <div className="memory-card relative h-[260px] w-[340px] flex-shrink-0 overflow-hidden rounded-lg bg-[var(--color-surface)]">
      <video
        src={src}
        controls
        preload="none"
        poster={`https://picsum.photos/seed/video/340/260`}
        className="h-full w-full object-cover"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
        <p className="font-sans text-sm text-[var(--color-cream)]">{caption}</p>
      </div>
    </div>
  )
}

function AudioCard({ src, caption }: { src: string; caption: string }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const percentage = (audioRef.current.currentTime / audioRef.current.duration) * 100
      setProgress(percentage || 0)
    }
  }

  const handleEnded = () => {
    setIsPlaying(false)
    setProgress(0)
  }

  return (
    <div className="memory-card flex h-[260px] w-[340px] flex-shrink-0 flex-col items-center justify-center gap-6 rounded-lg bg-[var(--color-surface)] p-6">
      <audio
        ref={audioRef}
        src={src}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <button
        onClick={togglePlay}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-gold)] text-[var(--color-bg)] transition-transform hover:scale-110"
        aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
      >
        {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
      </button>

      {/* Waveform progress bar */}
      <div className="flex h-8 w-full items-center gap-[2px]">
        {Array.from({ length: 40 }).map((_, i) => {
          const height = Math.random() * 100
          const isActive = (i / 40) * 100 <= progress
          return (
            <div
              key={i}
              className="flex-1 rounded-full transition-colors duration-150"
              style={{
                height: `${20 + height * 0.6}%`,
                backgroundColor: isActive ? 'var(--color-primary)' : 'var(--color-surface)',
                border: '1px solid var(--color-primary)',
              }}
            />
          )
        })}
      </div>

      <p className="text-center font-sans text-sm text-[var(--color-cream)]/80">{caption}</p>
    </div>
  )
}
