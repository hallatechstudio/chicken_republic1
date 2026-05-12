'use client'

import { useState } from 'react'

const stores = [
  {
    id: 1,
    name: 'Ikeja City Mall',
    address: 'Shop L56, Ikeja City Mall, Obafemi Awolowo Way, Ikeja, Lagos.',
    hours: '08:00 AM - 10:00 PM',
    status: 'OPEN',
    featured: true
  },
  {
    id: 2,
    name: 'Victoria Island',
    address: 'Adetokunbo Ademola St, Victoria Island 106104, Lagos.',
    hours: 'Opens at 09:00 AM',
    status: 'CLOSED'
  },
  {
    id: 3,
    name: 'Surulere Outlet',
    address: '82 Adeniran Ogunsanya St, Surulere, Lagos.',
    hours: 'Open Now - Soulfully Spiced Express',
    status: 'OPEN',
    featured: true
  }
]

export default function FindStore() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStore, setSelectedStore] = useState<number | null>(1)

  return (
    <section id="store" className="w-full bg-background py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black uppercase mb-12" style={{ fontFamily: 'var(--font-anton)' }}>
          Find Your Flavor
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Search & List */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <input
                type="text"
                placeholder="Enter city or area..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-3 md:p-4 border-[2px] border-foreground bg-card focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 text-foreground placeholder:text-foreground/50"
              />
            </div>

            <div className="space-y-3">
              {stores.map((store) => (
                <div
                  key={store.id}
                  onClick={() => setSelectedStore(store.id)}
                  className={`p-4 border-[3px] cursor-pointer transition-all shadow-[2px_2px_0px_0px_rgba(26,28,28,1)] hover:-translate-y-1 ${
                    selectedStore === store.id
                      ? 'bg-primary text-primary-foreground border-primary-foreground'
                      : 'bg-card border-foreground text-foreground hover:bg-muted'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-sm uppercase">{store.name}</h3>
                    <span className={`px-2 py-1 text-xs font-bold border border-current ${
                      store.status === 'OPEN' 
                        ? 'bg-secondary text-foreground' 
                        : 'bg-muted text-foreground/60'
                    }`}>
                      {store.status}
                    </span>
                  </div>
                  <p className={`text-xs mb-3 ${selectedStore === store.id ? 'text-primary-foreground/90' : 'text-foreground/70'}`}>
                    {store.address}
                  </p>
                  <p className={`text-xs font-semibold ${selectedStore === store.id ? 'text-primary-foreground' : 'text-primary'}`}>
                    🕐 {store.hours}
                  </p>
                </div>
              ))}
            </div>

            <button className="w-full bg-primary text-primary-foreground px-4 py-3 font-bold text-xs uppercase border-[2px] border-foreground shadow-[3px_3px_0px_0px_rgba(26,28,28,1)] hover:shadow-[1px_1px_0px_0px_rgba(26,28,28,1)] active:translate-y-[2px] active:shadow-none transition-all">
              View All Stores
            </button>
          </div>

          {/* Right Panel - Store Details */}
          <div className="lg:col-span-2">
            {selectedStore && (
              <div className="space-y-6">
                {stores.find(s => s.id === selectedStore) && (
                  <div className="bg-card border-[3px] border-foreground p-6 md:p-8 shadow-[4px_4px_0px_0px_rgba(26,28,28,1)]">
                    <div className="aspect-video bg-muted border-[2px] border-foreground mb-6 relative overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                        <div className="text-center">
                          <p className="text-4xl mb-2">📍</p>
                          <p className="font-bold text-foreground/60">Map View</p>
                          <p className="text-xs text-foreground/50 mt-2">{stores.find(s => s.id === selectedStore)?.name}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="font-bold text-sm text-foreground/60 uppercase mb-2">Location Details</h3>
                        <p className="text-sm font-semibold">{stores.find(s => s.id === selectedStore)?.name}</p>
                        <p className="text-xs text-foreground/70 mt-1">{stores.find(s => s.id === selectedStore)?.address}</p>
                      </div>

                      <div className="pt-4 border-t-[2px] border-muted flex gap-3">
                        <button className="flex-1 bg-card border-[2px] border-foreground text-foreground px-4 py-2 font-bold text-xs uppercase hover:bg-muted transition-colors">
                          📍 Directions
                        </button>
                        <button className="flex-1 bg-primary text-primary-foreground border-[2px] border-foreground px-4 py-2 font-bold text-xs uppercase shadow-[2px_2px_0px_0px_rgba(26,28,28,1)] hover:shadow-[1px_1px_0px_0px_rgba(26,28,28,1)] active:translate-y-[1px] active:shadow-none transition-all">
                          Order Here
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
