import { useState } from 'react'
import LandingView from './components/LandingView'
import Navigation from './components/Navigation'
import ConciergeChatView from './components/ConciergeChatView'
import CuratedMarketplace from './components/CuratedMarketplace'
import GuestProfile from './components/GuestProfile'

function App() {
  const [hasEntered, setHasEntered] = useState(false)
  const [activeTab, setActiveTab] = useState('concierge')

  if (!hasEntered) {
    return <LandingView onEnter={() => setHasEntered(true)} />
  }

  return (
    <div className="min-h-screen bg-stone pb-20">
      {activeTab === 'concierge' && <ConciergeChatView />}
      {activeTab === 'curated' && <CuratedMarketplace />}
      {activeTab === 'account' && <GuestProfile />}

      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}

export default App
