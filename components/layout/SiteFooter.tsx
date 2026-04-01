import { formatDate } from '@/lib/utils'
import { BIRTHDAY_CONFIG } from '@/lib/constants'

export function SiteFooter() {
  return (
    <footer className="flex flex-col items-center gap-2 px-4 py-8">
      <p className="font-display text-xs tracking-[0.2em] uppercase text-[var(--color-gold)]/60">
        {formatDate(BIRTHDAY_CONFIG.date)}
      </p>
      <p className="font-sans text-xs text-[var(--color-cream)]/40">
        Hecho con amor
      </p>
    </footer>
  )
}
