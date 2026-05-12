export default function Footer() {
  return (
    <footer className="w-full bg-foreground text-card border-t-[4px] border-secondary py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="font-black text-lg md:text-xl uppercase" style={{ fontFamily: 'var(--font-anton)' }}>
              <span className="text-secondary">CHICKEN</span> REPUBLIC
            </h3>
            <p className="text-xs md:text-sm text-card/70">
              © 2024 Chicken Republic. Soulfully Spiced West African Fast Food. Flavor you can feel, quality you can trust.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-secondary hover:text-card transition-colors text-lg">📘</a>
              <a href="#" className="text-secondary hover:text-card transition-colors text-lg">📷</a>
              <a href="#" className="text-secondary hover:text-card transition-colors text-lg">🐦</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm md:text-base uppercase text-secondary">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-xs md:text-sm text-card/70 hover:text-card transition-colors">Franchising</a></li>
              <li><a href="#" className="text-xs md:text-sm text-card/70 hover:text-card transition-colors">Quality Policy</a></li>
              <li><a href="#" className="text-xs md:text-sm text-card/70 hover:text-card transition-colors">Careers</a></li>
              <li><a href="#" className="text-xs md:text-sm text-card/70 hover:text-card transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm md:text-base uppercase text-secondary">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-xs md:text-sm text-card/70 hover:text-card transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-xs md:text-sm text-card/70 hover:text-card transition-colors">FAQs</a></li>
              <li><a href="#" className="text-xs md:text-sm text-card/70 hover:text-card transition-colors">Find Help</a></li>
              <li><a href="#" className="text-xs md:text-sm text-card/70 hover:text-card transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm md:text-base uppercase text-secondary">Join the Republic</h4>
            <p className="text-xs md:text-sm text-card/70">
              Get spicy deals delivered straight to your inbox.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-foreground border-[2px] border-card text-card text-xs placeholder:text-card/50 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button className="bg-secondary text-foreground px-4 py-2 font-bold text-xs border-[2px] border-card hover:bg-secondary/80 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t-[2px] border-card/30 pt-8 text-center text-xs md:text-sm text-card/60">
          <p>Made with 🌶️ in West Africa. Bringing soulfully spiced flavor to the world.</p>
        </div>
      </div>
    </footer>
  )
}
