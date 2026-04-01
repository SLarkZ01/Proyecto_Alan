import { BIRTHDAY_CONFIG } from '@/lib/constants'

export function SiteHeader() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-center px-4 py-4 backdrop-blur-sm">
      <span className="font-display text-xs tracking-[0.3em] uppercase text-[var(--color-gold)]">
        Celebrando a {BIRTHDAY_CONFIG.name}
      </span>
    </header>
  )
}
