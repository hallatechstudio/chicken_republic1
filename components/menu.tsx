import Image from 'next/image'

const menuItems = [
  {
    id: 1,
    name: '2PC Refuel Meal',
    description: 'Two pieces of our signature chicken served with pilaf rice, fried chips, and a refreshing drink',
    price: '₦1,800',
    tag: '₦1,600',
    image: '/chicken-meal.jpg'
  },
  {
    id: 2,
    name: '8PC Bucket',
    description: 'Share the joy! Eight pieces of our signature original or spicy recipe chicken. Perfect for the crew.',
    price: '₦3,500',
    tag: '₦3,150',
    image: '/chicken-bucket.jpg'
  },
  {
    id: 3,
    name: 'Quarter Rotisserie',
    description: 'Flame-grilled to perfection. Soulfully spiced rotisserie chicken served with your choice of side.',
    price: '₦2,200',
    tag: '₦1,980',
    image: '/hero-chicken.jpg'
  }
]

export default function Menu() {
  return (
    <section id="menu" className="w-full bg-background py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 md:mb-12">
          <div>
            <span className="text-xs md:text-sm font-bold text-muted-foreground uppercase tracking-wide">Soulfully Spiced Selection</span>
            <h2 className="text-4xl md:text-5xl font-black uppercase mt-2" style={{ fontFamily: 'var(--font-anton)' }}>Craveable Classics</h2>
          </div>
          <a href="#" className="text-primary font-bold text-xs md:text-sm uppercase border-b-2 border-primary hover:border-b-4 transition-all">
            Explore Full Menu →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {menuItems.map((item) => (
            <div key={item.id} className="bg-card border-[3px] border-foreground shadow-[4px_4px_0px_0px_rgba(26,28,28,1)] hover:shadow-[6px_6px_0px_0px_rgba(26,28,28,1)] transition-all group">
              {/* Image Container */}
              <div className="relative h-48 md:h-56 overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {item.tag && (
                  <div className="absolute top-3 right-3 bg-secondary border-[2px] border-foreground shadow-[2px_2px_0px_0px_rgba(26,28,28,1)] px-2 py-1">
                    <span className="font-bold text-xs text-foreground">{item.tag}</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 md:p-5">
                <h3 className="text-lg md:text-xl font-black uppercase mb-2" style={{ fontFamily: 'var(--font-anton)' }}>
                  {item.name}
                </h3>
                <p className="text-xs md:text-sm text-foreground/70 mb-4 leading-relaxed">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-foreground/50 text-xs line-through">{item.price}</span>
                  <span className="font-bold text-primary text-lg">{item.tag}</span>
                </div>

                <button className="w-full bg-primary text-primary-foreground px-3 py-2 font-bold text-xs uppercase border-[2px] border-foreground shadow-[2px_2px_0px_0px_rgba(26,28,28,1)] hover:shadow-[1px_1px_0px_0px_rgba(26,28,28,1)] active:translate-y-[1px] active:shadow-none transition-all">
                  ♥ Add To Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
