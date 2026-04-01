'use client'

import { useCountdown } from '@/hooks/useCountdown'
import { CountdownUnit } from '@/components/ui/CountdownUnit'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { BIRTHDAY_CONFIG } from '@/lib/constants'

export function CountdownSection() {
  const countdown = useCountdown(BIRTHDAY_CONFIG.date)

  return (
    <section className="flex flex-col items-center gap-10 px-4 py-20">
      <SectionTitle>Faltan</SectionTitle>

      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
        <CountdownUnit value={countdown.days} label="días" />
        <CountdownUnit value={countdown.hours} label="horas" />
        <CountdownUnit value={countdown.minutes} label="minutos" />
        <CountdownUnit value={countdown.seconds} label="segundos" />
      </div>
    </section>
  )
}
