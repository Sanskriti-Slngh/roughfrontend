import { MessageCircle, Sparkles, User } from 'lucide-react'

export default function Navigation({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'concierge', label: 'Concierge', icon: MessageCircle },
    { id: 'curated', label: 'Curated', icon: Sparkles },
    { id: 'account', label: 'Account', icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-stone/80 backdrop-blur-md border-t border-charcoal/10 z-50">
      <div className="flex items-center justify-around px-4 py-3">
        {tabs.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 transition-all duration-300 ease-out ${
                isActive ? 'text-gold' : 'text-charcoal/50'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={1.5} />
              <span
                className={`text-xs tracking-wider ${
                  isActive ? 'font-serif font-medium' : 'font-sans'
                }`}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
