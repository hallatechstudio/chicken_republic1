import Image from 'next/image'
import Header from '@/components/header'
import Hero from '@/components/hero'
import Menu from '@/components/menu'
import Deals from '@/components/deals'
import Spice from '@/components/spice'
import FindStore from '@/components/find-store'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <Menu />
      <Deals />
      <Spice />
      <FindStore />
      <Footer />
    </div>
  )
}
