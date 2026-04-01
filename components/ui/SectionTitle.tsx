import { cn } from '@/lib/utils'

interface SectionTitleProps {
  children: React.ReactNode
  className?: string
}

export function SectionTitle({ children, className }: SectionTitleProps) {
  return (
    <h2
      className={cn(
        'font-display text-center text-sm tracking-[0.3em] uppercase',
        'text-[var(--color-gold)]',
        className
      )}
    >
      {children}
    </h2>
  )
}
