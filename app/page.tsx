import dynamic from 'next/dynamic'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'

// Dynamic imports for performance
const HeroSection = dynamic(
  () => import('@/components/sections/HeroSection').then((mod) => ({ default: mod.HeroSection })),
  { ssr: true }
)

const CountdownSection = dynamic(
  () => import('@/components/sections/CountdownSection').then((mod) => ({ default: mod.CountdownSection })),
  { ssr: true }
)

const FriendsSection = dynamic(
  () => import('@/components/sections/FriendsSection').then((mod) => ({ default: mod.FriendsSection })),
  { ssr: true }
)

const MemoriesCarousel = dynamic(
  () => import('@/components/sections/MemoriesCarousel').then((mod) => ({ default: mod.MemoriesCarousel })),
  { ssr: true }
)

const ClosingSection = dynamic(
  () => import('@/components/sections/ClosingSection').then((mod) => ({ default: mod.ClosingSection })),
  { ssr: true }
)

export default function BirthdayPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen">
        <HeroSection />
        <CountdownSection />
        <FriendsSection />
        <MemoriesCarousel />
        <ClosingSection />
      </main>
      <SiteFooter />
    </>
  )
}
