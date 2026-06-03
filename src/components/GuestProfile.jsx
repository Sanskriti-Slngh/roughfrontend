import { Key, Calendar, Crown } from 'lucide-react'

export default function GuestProfile() {
  return (
    <div className="min-h-screen px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-charcoal mb-1">Account</h1>
        <p className="text-sm text-charcoal/60">Your guest profile</p>
      </div>

      {/* Digital Member Card */}
      <div className="bg-charcoal rounded-sm p-8 mb-6 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(197, 160, 89, 0.1) 10px, rgba(197, 160, 89, 0.1) 20px)'
          }} />
        </div>

        {/* Card Content */}
        <div className="relative z-10">
          {/* Logo */}
          <div className="w-12 h-12 border border-gold/40 flex items-center justify-center mb-8">
            <span className="font-serif text-3xl text-stone">L</span>
          </div>

          {/* Guest Info */}
          <div className="mb-6">
            <p className="text-gold/70 text-xs uppercase tracking-widest mb-2">
              Guest Name
            </p>
            <h2 className="font-serif text-3xl text-stone">
              Alexander Mercer
            </h2>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-gold/70 text-xs uppercase tracking-wider mb-1">
                Suite
              </p>
              <p className="text-stone text-lg font-serif">
                402
              </p>
            </div>
            <div>
              <p className="text-gold/70 text-xs uppercase tracking-wider mb-1">
                Status
              </p>
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-gold" strokeWidth={1.5} />
                <p className="text-stone text-lg font-serif">
                  Platinum
                </p>
              </div>
            </div>
          </div>

          {/* Checkout Date */}
          <div className="pt-4 border-t border-stone/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gold/70 text-xs uppercase tracking-wider mb-1">
                  Checkout
                </p>
                <p className="text-stone">
                  January 25, 2026
                </p>
              </div>
              <Calendar className="w-5 h-5 text-gold/50" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Key Status */}
      <div className="bg-white border border-charcoal/10 rounded-sm p-6 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold/10 rounded-sm flex items-center justify-center">
              <Key className="w-5 h-5 text-gold" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-charcoal font-medium mb-1">Mobile Key</p>
              <p className="text-xs text-charcoal/60">Active & Ready</p>
            </div>
          </div>
          <div className="w-3 h-3 rounded-full bg-gold animate-pulse" />
        </div>
      </div>

      {/* Quick Info Cards */}
      <div className="space-y-3">
        <InfoCard
          title="Preferences"
          value="Saved"
          description="Room temperature, pillows, amenities"
        />
        <InfoCard
          title="Requests"
          value="2 Active"
          description="View your current service requests"
        />
        <InfoCard
          title="Loyalty Points"
          value="2,450"
          description="Platinum tier benefits unlocked"
        />
      </div>
    </div>
  )
}

function InfoCard({ title, value, description }) {
  return (
    <div className="bg-white border border-charcoal/10 rounded-sm p-4">
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm text-charcoal/60">{title}</p>
        <p className="font-serif text-lg text-charcoal">{value}</p>
      </div>
      <p className="text-xs text-charcoal/40">{description}</p>
    </div>
  )
}
