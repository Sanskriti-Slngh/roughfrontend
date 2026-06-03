# Quick Start Guide

## 🚀 The Lumiere is Running!

Your luxury hotel concierge app is now live at: **http://localhost:5173/**

## 🔑 Setting Up the AI Concierge

To enable the AI chat functionality, you'll need a Google Gemini API key:

### Step 1: Get Your API Key
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your new API key

### Step 2: Configure the App
1. Create a `.env` file in the project root (it's already in `.gitignore`)
2. Add your API key:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
3. The app will automatically reload with AI capabilities enabled

### Step 3: Experience The Lumiere
- Open http://localhost:5173/ in your browser
- Click "Access Concierge" on the splash screen
- Explore the three main sections:
  - **Concierge**: Chat with Lumi, your AI assistant
  - **Curated**: Browse and reserve luxury experiences
  - **Account**: View your platinum member profile

## 🎨 Features

### AI Concierge (Lumi)
- Request hotel services (towels, amenities, etc.)
- Get local San Francisco recommendations
- Ask about hotel amenities
- Sophisticated, boutique luxury tone

### Curated Marketplace
- **Sunset Bay Charter** - $125 private yacht
- **Extended Sanctuary** - $45 late checkout
- **In-Suite Couples Massage** - $280 spa service
- **The Pinnacle Tasting Menu** - $180 dining experience

### Guest Profile
- Digital membership card
- Platinum status display
- Mobile key indicator
- Checkout information

## 📱 Design Notes

This app is **mobile-first** with:
- Playfair Display serif font for headings
- Inter sans-serif for body text
- Warm stone background (#F2F2EF)
- Charcoal text (#1c1c1c)
- Champagne gold accents (#C5A059)
- Sharp corners and minimal borders
- Smooth transitions and animations

## 🛠️ Commands

```bash
# Development server (already running)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 💡 Tips

- The app works without an API key, but chat will be limited
- Try asking Lumi for extra towels or local restaurant recommendations
- Reserve experiences in the Curated section
- The app automatically saves your preferences

Enjoy your stay at The Lumiere! ✨
