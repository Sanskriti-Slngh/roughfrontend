import { useState } from 'react'
import { Check } from 'lucide-react'

const EXPERIENCES = [
  {
    id: 1,
    title: 'Sunset Bay Charter',
    category: 'experience',
    price: 125,
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=2070&auto=format&fit=crop',
    description: 'Private luxury yacht experience at sunset'
  },
  {
    id: 2,
    title: 'Extended Sanctuary',
    category: 'service',
    price: 45,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
    description: 'Late checkout until 4 PM'
  },
  {
    id: 3,
    title: 'In-Suite Couples Massage',
    category: 'service',
    price: 280,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop',
    description: 'Luxurious spa experience in your room'
  },
  {
    id: 4,
    title: 'The Pinnacle Tasting Menu',
    category: 'dining',
    price: 180,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop',
    description: 'Seven-course culinary journey'
  },
]

export default function CuratedMarketplace() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [reservedItems, setReservedItems] = useState(new Set())

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'experience', label: 'Experience' },
    { id: 'service', label: 'Service' },
    { id: 'dining', label: 'Dining' },
  ]

  const filteredExperiences = activeFilter === 'all'
    ? EXPERIENCES
    : EXPERIENCES.filter(exp => exp.category === activeFilter)

  const handleReserve = (id) => {
    setReservedItems(prev => new Set([...prev, id]))
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-stone/80 backdrop-blur-md border-b border-charcoal/10 px-6 py-6">
        <h1 className="font-serif text-3xl text-charcoal mb-1">Curated</h1>
        <p className="text-sm text-charcoal/60">Exclusive experiences await</p>
      </div>

      {/* Filters */}
      <div className="sticky top-[88px] z-30 bg-stone/90 backdrop-blur-sm px-6 py-4 border-b border-charcoal/5">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-sm border transition-all duration-300 ease-out whitespace-nowrap ${
                activeFilter === filter.id
                  ? 'bg-charcoal text-stone border-charcoal font-serif'
                  : 'bg-white text-charcoal/60 border-charcoal/10 hover:border-gold/30'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="px-4 py-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredExperiences.map(experience => {
          const isReserved = reservedItems.has(experience.id)

          return (
            <div
              key={experience.id}
              className="bg-white border border-charcoal/10 rounded-sm overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute top-3 right-3 bg-charcoal/80 backdrop-blur-sm px-3 py-1 rounded-sm">
                  <span className="text-gold font-serif text-sm">
                    ${experience.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-serif text-xl text-charcoal mb-1">
                  {experience.title}
                </h3>
                <p className="text-sm text-charcoal/60 mb-4">
                  {experience.description}
                </p>

                <button
                  onClick={() => handleReserve(experience.id)}
                  disabled={isReserved}
                  className={`w-full py-2 rounded-sm border transition-all duration-300 ease-out flex items-center justify-center gap-2 ${
                    isReserved
                      ? 'bg-gold/10 border-gold text-gold cursor-default'
                      : 'bg-charcoal text-stone border-charcoal hover:bg-charcoal/90'
                  }`}
                >
                  {isReserved ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={1.5} />
                      <span className="font-serif text-sm">Confirmed</span>
                    </>
                  ) : (
                    <span className="font-serif text-sm">Reserve</span>
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
