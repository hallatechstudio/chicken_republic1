'use client'

import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-card border-b-[3px] border-foreground shadow-[4px_4px_0px_0px_rgba(26,28,28,1)]">
      <nav className="flex justify-between items-center px-4 md:px-8 py-3 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-xl md:text-2xl font-bold text-primary uppercase tracking-tighter" style={{ fontFamily: 'var(--font-anton)' }}>
            CHICKEN<br className="md:hidden" />
            <span className="md:hidden"> </span>REPUBLIC
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#menu" className="font-semibold text-sm text-foreground hover:text-primary transition-colors">Menu</a>
          <a href="#deals" className="font-semibold text-sm text-foreground hover:text-primary transition-colors">Refuel Deals</a>
          <a href="#store" className="font-semibold text-sm text-primary border-b-4 border-primary">Store Locator</a>
          <a href="#" className="font-semibold text-sm text-foreground hover:text-primary transition-colors">Our Story</a>
        </div>

        <button 
          className="hidden md:block bg-primary text-primary-foreground px-6 py-2 font-bold text-xs uppercase border-[2px] border-foreground shadow-[3px_3px_0px_0px_rgba(26,28,28,1)] hover:shadow-[1px_1px_0px_0px_rgba(26,28,28,1)] active:translate-y-[2px] active:shadow-none transition-all"
        >
          Order Now
        </button>

        <button 
          className="md:hidden text-foreground text-2xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-t-[2px] border-foreground p-4 space-y-3">
          <a href="#menu" className="block font-semibold text-sm text-foreground hover:text-primary">Menu</a>
          <a href="#deals" className="block font-semibold text-sm text-foreground hover:text-primary">Refuel Deals</a>
          <a href="#store" className="block font-semibold text-sm text-foreground hover:text-primary">Store Locator</a>
          <a href="#" className="block font-semibold text-sm text-foreground hover:text-primary">Our Story</a>
          <button className="w-full bg-primary text-primary-foreground px-4 py-2 font-bold text-xs uppercase border-[2px] border-foreground shadow-[2px_2px_0px_0px_rgba(26,28,28,1)]">
            Order Now
          </button>
        </div>
      )}
    </header>
  )
}
