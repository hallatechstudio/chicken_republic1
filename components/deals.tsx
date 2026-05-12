import Image from 'next/image'

export default function Deals() {
  return (
    <section id="deals" className="w-full bg-secondary border-y-[4px] border-foreground py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="bg-primary text-primary-foreground px-4 py-2 border-[2px] border-foreground shadow-[2px_2px_0px_0px_rgba(26,28,28,1)] w-fit">
              <span className="font-bold text-xs uppercase tracking-wider">Soulfully Spiced Deals</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black uppercase" style={{ fontFamily: 'var(--font-anton)' }}>
              <span className="text-primary">Refuel Your</span><br />
              <span className="text-primary">Appetite</span>
            </h2>

            <p className="text-base text-foreground/80 leading-relaxed max-w-lg">
              Legendary flavor at prices that make your wallet smile. From the iconic Refuel Meal to student combos, we&apos;ve got your hunger covered.
            </p>

            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 bg-card border-[2px] border-foreground p-3 md:p-4 shadow-[2px_2px_0px_0px_rgba(26,28,28,1)]">
                <span className="text-primary text-xl font-black">🔥</span>
                <div>
                  <h4 className="font-bold text-sm uppercase">The Refuel Meal</h4>
                  <p className="text-xs text-foreground/70">2-for-1 Express Meals</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-card border-[2px] border-foreground p-3 md:p-4 shadow-[2px_2px_0px_0px_rgba(26,28,28,1)]">
                <span className="text-secondary text-xl font-black">⭐</span>
                <div>
                  <h4 className="font-bold text-sm uppercase">Student Special</h4>
                  <p className="text-xs text-foreground/70">Refuel Max for just ₦1,800</p>
                </div>
              </div>
            </div>

            <button className="mt-6 bg-primary text-primary-foreground px-6 py-3 font-bold text-xs uppercase border-[2px] border-foreground shadow-[3px_3px_0px_0px_rgba(26,28,28,1)] hover:shadow-[1px_1px_0px_0px_rgba(26,28,28,1)] active:translate-y-[2px] active:shadow-none transition-all">
              View All Deals
            </button>
          </div>

          {/* Right Image Grid */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <div className="col-span-2 md:col-span-1 h-64 md:h-80 relative border-[3px] border-foreground shadow-[3px_3px_0px_0px_rgba(26,28,28,1)]">
              <Image
                src="/chicken-meal.jpg"
                alt="Legendary value meals"
                fill
                className="object-cover"
              />
            </div>
            <div className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1 h-64 md:h-80 relative border-[3px] border-foreground shadow-[3px_3px_0px_0px_rgba(26,28,28,1)]">
              <Image
                src="/hero-chicken.jpg"
                alt="Premium chicken"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
