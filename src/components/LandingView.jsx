import { ArrowRight } from 'lucide-react'

export default function LandingView({ onEnter }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-charcoal/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen px-6 py-12">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          {/* Logo/Monogram */}
          <div className="w-20 h-20 border border-gold/30 flex items-center justify-center mb-8">
            <span className="font-serif text-5xl text-stone">L</span>
          </div>

          {/* Welcome Text */}
          <h1 className="text-5xl md:text-6xl text-stone mb-3 tracking-tight">
            The Lumiere
          </h1>
          <p className="text-gold text-sm tracking-widest uppercase mb-12">
            San Francisco
          </p>

          {/* Guest Card */}
          <div className="bg-stone/10 backdrop-blur-md border border-stone/20 rounded-sm px-8 py-6 max-w-sm w-full">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-stone/60 text-xs uppercase tracking-wider mb-1">
                  Your Suite
                </p>
                <p className="text-stone text-2xl font-serif">
                  Room 402
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                <span className="text-stone/80 text-xs">Connected</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={onEnter}
          className="group w-full max-w-sm bg-charcoal text-stone border border-gold/30 px-8 py-4 rounded-sm hover:bg-charcoal/90 transition-all duration-300 ease-out flex items-center justify-between"
        >
          <span className="font-serif text-lg tracking-wide">
            Access Concierge
          </span>
          <ArrowRight
            className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
            strokeWidth={1.5}
          />
        </button>
      </div>
    </div>
  )
}
