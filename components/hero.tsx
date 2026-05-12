import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative w-full bg-secondary/80 border-b-[4px] border-foreground overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-4 md:space-y-6 z-10">
          <div className="bg-primary text-primary-foreground px-3 md:px-4 py-1 md:py-2 border-[2px] border-foreground shadow-[2px_2px_0px_0px_rgba(26,28,28,1)] w-fit">
            <span className="font-bold text-xs md:text-sm uppercase tracking-wider">Most wanted appeal meal</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight uppercase" style={{ fontFamily: 'var(--font-anton)' }}>
            <span className="text-primary">Soulfully</span><br />
            <span className="text-foreground">Spiced</span><br />
            <span className="text-primary">Satisfaction</span>
          </h1>

          <p className="text-base md:text-lg text-foreground/80 leading-relaxed max-w-md">
            Experience the legendary taste of our signature West African fried chicken. Hot, juicy, and packed with flavor that hits the spot every single time.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4">
            <button className="bg-primary text-primary-foreground px-4 md:px-6 py-2 md:py-3 font-bold text-xs md:text-sm uppercase border-[2px] border-foreground shadow-[3px_3px_0px_0px_rgba(26,28,28,1)] hover:shadow-[1px_1px_0px_0px_rgba(26,28,28,1)] active:translate-y-[2px] active:shadow-none transition-all">
              Get Refuel Deal
            </button>
            <button className="bg-card text-foreground px-4 md:px-6 py-2 md:py-3 font-bold text-xs md:text-sm uppercase border-[2px] border-foreground hover:bg-muted transition-colors">
              View Menu
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative h-64 md:h-80 lg:h-96 flex items-center justify-center md:justify-end">
          <div className="absolute w-full h-full max-w-xs md:max-w-sm bg-primary border-[3px] border-foreground shadow-[6px_6px_0px_0px_rgba(26,28,28,1)] -rotate-3 md:rotate-0"></div>
          <div className="relative z-10 w-full h-full max-w-xs md:max-w-sm border-[3px] border-foreground shadow-[4px_4px_0px_0px_rgba(26,28,28,1)]">
            <Image
              src="/hero-chicken.jpg"
              alt="Golden crispy fried chicken with smoke"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 bg-secondary border-[3px] border-foreground shadow-[2px_2px_0px_0px_rgba(26,28,28,1)] rounded-full w-20 h-20 md:w-28 md:h-28 flex items-center justify-center">
            <span className="text-center text-foreground font-black text-lg md:text-2xl" style={{ fontFamily: 'var(--font-anton)' }}>₦2500</span>
          </div>
        </div>
      </div>

      {/* Yellow divider line */}
      <div className="h-1 md:h-2 bg-foreground w-full mt-8"></div>
    </section>
  )
}
