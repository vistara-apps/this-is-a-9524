import React, { useState, useEffect } from 'react'
import { Shield, MapPin, Phone, Mic, MicOff, AlertTriangle, ChevronRight, Star, Globe, Users } from 'lucide-react'
import AppShell from './components/AppShell'
import StateGuideCard from './components/StateGuideCard'
import ScriptButton from './components/ScriptButton'
import AlertButton from './components/AlertButton'
import RecordButton from './components/RecordButton'
import PremiumModal from './components/PremiumModal'
import { useLocation } from './hooks/useLocation'
import { useOpenAI } from './hooks/useOpenAI'
import { useAuth } from './contexts/AuthContext'
import { stateService } from './services/database'

function App() {
  const [currentState, setCurrentState] = useState('California')
  const [showPremiumModal, setShowPremiumModal] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [language, setLanguage] = useState('en') // en | es
  const [activeTab, setActiveTab] = useState('rights') // rights | scripts | tools
  const [stateData, setStateData] = useState(null)

  const { location, loading: locationLoading } = useLocation()
  const { generateContent, generateStateGuide, generateScript, loading: aiLoading } = useOpenAI()
  const { user, subscription, isPremium, upgradeToPremium, loading: authLoading } = useAuth()

  // Get subscription status from auth context
  const subscriptionStatus = isPremium ? 'premium' : 'free'

  useEffect(() => {
    if (location && location.state) {
      setCurrentState(location.state)
    }
  }, [location])

  // Load state-specific data when state changes
  useEffect(() => {
    loadStateData(currentState)
  }, [currentState])

  const loadStateData = async (stateName) => {
    try {
      const { data, error } = await stateService.getStateInfo(stateName)
      if (!error && data) {
        setStateData(data)
      }
    } catch (error) {
      console.error('Error loading state data:', error)
    }
  }

  const handleSubscribe = () => {
    setShowPremiumModal(true)
  }

  const handleUpgrade = async () => {
    try {
      const { success, error } = await upgradeToPremium()
      
      if (success) {
        setShowPremiumModal(false)
        alert('Welcome to Premium! 🎉')
      } else {
        console.error('Upgrade failed:', error)
        alert('Upgrade failed. Please try again.')
      }
    } catch (error) {
      console.error('Upgrade error:', error)
      alert('Upgrade failed. Please try again.')
    }
  }

  const handleLanguageChange = (newLanguage) => {
    if (newLanguage === 'es' && subscriptionStatus === 'free') {
      setShowPremiumModal(true)
      return
    }
    setLanguage(newLanguage)
  }

  return (
    <AppShell 
      currentState={currentState}
      onStateChange={setCurrentState}
      subscriptionStatus={subscriptionStatus}
      onSubscribe={handleSubscribe}
      language={language}
      onLanguageChange={handleLanguageChange}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      <div className="min-h-screen bg-bg">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/20 to-accent/20 px-4 sm:px-6 py-8 sm:py-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <Shield className="w-12 h-12 text-primary mr-3" />
                <h1 className="text-3xl sm:text-4xl font-semibold text-white">
                  KnowMyRightsAI
                </h1>
              </div>
              <p className="text-lg text-white/80 max-w-2xl mx-auto">
                Your pocket guide to legal rights during police interactions
              </p>
              <div className="flex items-center justify-center mt-4 text-sm text-white/60">
                <MapPin className="w-4 h-4 mr-2" />
                <span>{locationLoading ? 'Detecting location...' : `Rights for ${currentState}`}</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
              <div className="card text-center">
                <Users className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-semibold text-white">50K+</div>
                <div className="text-sm text-white/60">Users Protected</div>
              </div>
              <div className="card text-center">
                <Globe className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-semibold text-white">50</div>
                <div className="text-sm text-white/60">States Covered</div>
              </div>
              <div className="card text-center">
                <Star className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-semibold text-white">4.9</div>
                <div className="text-sm text-white/60">User Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 sm:px-6 py-8">
          <div className="max-w-7xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex space-x-1 mb-8 bg-surface p-1 rounded-lg">
              {[
                { id: 'rights', label: 'My Rights', icon: Shield },
                { id: 'scripts', label: 'What to Say', icon: Phone },
                { id: 'tools', label: 'Safety Tools', icon: AlertTriangle }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex-1 flex items-center justify-center py-3 px-4 rounded-md font-medium transition-colors ${
                    activeTab === id
                      ? 'bg-primary text-white'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:hidden">{label.split(' ')[0]}</span>
                </button>
              ))}
            </div>

            {/* Rights Tab */}
            {activeTab === 'rights' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <StateGuideCard 
                    state={currentState}
                    subscriptionStatus={subscriptionStatus}
                    onUpgrade={handleSubscribe}
                    generateContent={generateContent}
                    generateStateGuide={generateStateGuide}
                    loading={aiLoading}
                    stateData={stateData}
                  />
                  
                  <div className="card">
                    <h3 className="text-xl font-semibold text-white mb-4">
                      Key Rights Summary
                    </h3>
                    <div className="space-y-3">
                      {[
                        'Right to remain silent',
                        'Right to refuse searches (in most cases)',
                        'Right to ask if you\'re free to leave',
                        'Right to request a lawyer',
                        'Right to record interactions (in public)'
                      ].map((right, index) => (
                        <div key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                          <span className="text-white/80">{right}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Scripts Tab */}
            {activeTab === 'scripts' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ScriptButton 
                    variant="english"
                    subscriptionStatus={subscriptionStatus}
                    onUpgrade={handleSubscribe}
                    generateContent={generateContent}
                    generateScript={generateScript}
                    loading={aiLoading}
                    currentState={currentState}
                  />
                  <ScriptButton 
                    variant="spanish"
                    subscriptionStatus={subscriptionStatus}
                    onUpgrade={handleSubscribe}
                    generateContent={generateContent}
                    generateScript={generateScript}
                    loading={aiLoading}
                    currentState={currentState}
                  />
                </div>

                <div className="card">
                  <h3 className="text-xl font-semibold text-white mb-4">
                    What NOT to Say
                  </h3>
                  <div className="space-y-3">
                    {[
                      '"I have nothing to hide"',
                      '"Go ahead and search"',
                      'Arguing about the law',
                      'Physical resistance',
                      'False information about identity'
                    ].map((phrase, index) => (
                      <div key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-white/80">{phrase}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tools Tab */}
            {activeTab === 'tools' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <RecordButton 
                    isRecording={isRecording}
                    onToggleRecording={setIsRecording}
                    subscriptionStatus={subscriptionStatus}
                    onUpgrade={handleSubscribe}
                  />
                  <AlertButton 
                    subscriptionStatus={subscriptionStatus}
                    onUpgrade={handleSubscribe}
                  />
                </div>

                <div className="card">
                  <h3 className="text-xl font-semibold text-white mb-4">
                    Emergency Information
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-md">
                      <h4 className="font-semibold text-red-400 mb-2">Emergency: Call 911</h4>
                      <p className="text-white/80 text-sm">
                        If you feel your safety is in immediate danger
                      </p>
                    </div>
                    <div className="p-4 bg-accent/10 border border-accent/20 rounded-md">
                      <h4 className="font-semibold text-accent mb-2">ACLU: 1-877-6-PROFILE</h4>
                      <p className="text-white/80 text-sm">
                        Report police misconduct or profiling
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Premium Modal */}
        {showPremiumModal && (
          <PremiumModal 
            onClose={() => setShowPremiumModal(false)}
            onUpgrade={handleUpgrade}
          />
        )}
      </div>
    </AppShell>
  )
}

export default App
