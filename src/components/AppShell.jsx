import React, { useState } from 'react'
import { Menu, X, Crown, Globe, MapPin, Settings } from 'lucide-react'

const AppShell = ({ 
  currentState, 
  onStateChange, 
  subscriptionStatus, 
  onSubscribe, 
  language, 
  onLanguageChange,
  children 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const states = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
    'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
    'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
    'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
    'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
    'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
    'Wisconsin', 'Wyoming'
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-md text-white/60 hover:text-white hover:bg-white/10"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div className="flex items-center ml-2 md:ml-0">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-sm">KR</span>
                </div>
                <span className="ml-2 font-semibold text-white hidden sm:inline">
                  KnowMyRightsAI
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {/* State Selector */}
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-white/60 mr-2" />
                <select
                  value={currentState}
                  onChange={(e) => onStateChange(e.target.value)}
                  className="bg-surface border border-white/20 rounded-md px-3 py-1 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {states.map(state => (
                    <option key={state} value={state} className="bg-surface">
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              {/* Language Selector */}
              <div className="flex items-center">
                <Globe className="w-4 h-4 text-white/60 mr-2" />
                <select
                  value={language}
                  onChange={(e) => onLanguageChange(e.target.value)}
                  className="bg-surface border border-white/20 rounded-md px-3 py-1 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="en" className="bg-surface">English</option>
                  <option value="es" className="bg-surface">
                    Español {subscriptionStatus === 'free' && '👑'}
                  </option>
                </select>
              </div>

              {/* Subscription Status */}
              <button
                onClick={onSubscribe}
                className={`flex items-center px-3 py-1 rounded-md text-sm font-medium ${
                  subscriptionStatus === 'premium'
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black'
                    : 'bg-primary hover:bg-primary/90 text-white'
                }`}
              >
                <Crown className="w-4 h-4 mr-1" />
                {subscriptionStatus === 'premium' ? 'Premium' : 'Upgrade'}
              </button>
            </div>

            {/* Mobile menu button and status */}
            <div className="md:hidden flex items-center">
              {subscriptionStatus === 'premium' && (
                <Crown className="w-5 h-5 text-yellow-400 mr-2" />
              )}
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-white/10">
              <div className="space-y-4">
                {/* State Selector */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-1">
                    State
                  </label>
                  <select
                    value={currentState}
                    onChange={(e) => onStateChange(e.target.value)}
                    className="w-full bg-surface border border-white/20 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {states.map(state => (
                      <option key={state} value={state} className="bg-surface">
                        {state}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Language Selector */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-1">
                    Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => onLanguageChange(e.target.value)}
                    className="w-full bg-surface border border-white/20 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="en" className="bg-surface">English</option>
                    <option value="es" className="bg-surface">
                      Español {subscriptionStatus === 'free' && '(Premium)'}
                    </option>
                  </select>
                </div>

                {/* Upgrade Button */}
                <button
                  onClick={onSubscribe}
                  className="w-full btn-primary flex items-center justify-center"
                >
                  <Crown className="w-4 h-4 mr-2" />
                  {subscriptionStatus === 'premium' ? 'Premium Active' : 'Upgrade to Premium'}
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-white/10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="text-center">
            <p className="text-white/60 text-sm">
              © 2024 KnowMyRightsAI. Educational purposes only. Not legal advice.
            </p>
            <p className="text-white/40 text-xs mt-2">
              Always consult with a qualified attorney for legal matters.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AppShell