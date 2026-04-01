'use client'

import { useAnimeEntrance } from '@/hooks/useAnimeEntrance'
import { FriendCard } from '@/components/ui/FriendCard'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { BIRTHDAY_CONFIG } from '@/lib/constants'

export function FriendsSection() {
  const { friends } = BIRTHDAY_CONFIG
  const gridRef = useAnimeEntrance<HTMLDivElement>({
    stagger: 150,
    from: 'translateY',
    distance: 60,
  })

  return (
    <section className="flex flex-col items-center gap-10 px-4 py-20">
      <SectionTitle>Ellos lo hacen especial</SectionTitle>

      <div
        ref={gridRef}
        className="grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-2"
      >
        {friends.map((friend) => (
          <FriendCard key={friend.id} friend={friend} />
        ))}
      </div>
    </section>
  )
}
