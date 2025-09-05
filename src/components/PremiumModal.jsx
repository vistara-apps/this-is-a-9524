import React from 'react'
import { X, Crown, Check, Star } from 'lucide-react'

const PremiumModal = ({ onClose, onUpgrade }) => {
  const features = [
    'Unlimited recordings and storage',
    'Spanish translations and bilingual support',
    'Advanced state-specific legal guides',
    'Custom script generator',
    'Unlimited emergency contacts',
    'Priority customer support',
    'Ad-free experience',
    'Offline access to guides'
  ]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-3">
                <Crown className="w-6 h-6 text-black" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                Upgrade to Premium
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-md text-white/60 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Pricing */}
          <div className="text-center mb-6">
            <div className="text-3xl font-bold text-white mb-2">
              $2.99<span className="text-lg text-white/60">/month</span>
            </div>
            <div className="text-accent">Cancel anytime</div>
          </div>

          {/* Features */}
          <div className="space-y-3 mb-6">
            <h3 className="font-semibold text-white mb-3">Premium Features:</h3>
            {features.map((feature, index) => (
              <div key={index} className="flex items-start">
                <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-white/80 text-sm">{feature}</span>
              </div>
            ))}
          </div>

          {/* Social Proof */}
          <div className="bg-bg rounded-md p-4 mb-6">
            <div className="flex items-center justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
              ))}
            </div>
            <div className="text-center text-white/80 text-sm">
              "This app gave me confidence during a traffic stop. The scripts were exactly what I needed."
            </div>
            <div className="text-center text-white/60 text-xs mt-2">
              - Sarah M., Premium User
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <button
              onClick={onUpgrade}
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold py-3 px-6 rounded-md transition-colors"
            >
              Start Premium Trial
            </button>
            <button
              onClick={onClose}
              className="w-full btn-secondary"
            >
              Maybe Later
            </button>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-white/40 mt-4">
            No commitment. Cancel anytime in your account settings.
          </div>
        </div>
      </div>
    </div>
  )
}

export default PremiumModal