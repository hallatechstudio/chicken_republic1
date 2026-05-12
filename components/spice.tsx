export default function Spice() {
  const spiceOptions = [
    {
      name: 'Soulfully Spiced',
      description: 'Our signature heat level. Perfectly balanced flavor with a kick.',
      icon: '🌶️🌶️🌶️'
    },
    {
      name: 'Soul Ablaze',
      description: 'For the brave only. Intense West African peppers for the ultimate burn.',
      icon: '🌶️🌶️🌶️🔥'
    },
    {
      name: 'Mild & Mellow',
      description: 'Zero heat, all flavor. Perfect for those who prefer the gentle side.',
      icon: '✨'
    }
  ]

  return (
    <section className="w-full bg-foreground py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-3xl md:text-4xl font-black uppercase text-card mb-2" style={{ fontFamily: 'var(--font-anton)' }}>
          How Spicy Can You Handle?
        </h2>
        <p className="text-center text-sm md:text-base text-card/80 mb-12 max-w-2xl mx-auto">
          Choose your heat level and let us know how you like it. Every meal is customizable.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {spiceOptions.map((option, index) => (
            <div 
              key={index}
              className={`p-6 md:p-8 border-[3px] border-card shadow-[3px_3px_0px_0px_rgba(255,255,255,0.1)] ${
                index === 1 
                  ? 'bg-secondary text-foreground' 
                  : 'bg-card/10 text-card'
              }`}
            >
              <div className="text-3xl md:text-4xl mb-4">{option.icon}</div>
              <h3 className="text-lg md:text-xl font-black uppercase mb-3" style={{ fontFamily: 'var(--font-anton)' }}>
                {option.name}
              </h3>
              <p className="text-sm leading-relaxed">
                {option.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
