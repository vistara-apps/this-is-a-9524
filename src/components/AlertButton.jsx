import React, { useState } from 'react'
import { AlertTriangle, Phone, Crown, MapPin, Clock } from 'lucide-react'

const AlertButton = ({ subscriptionStatus, onUpgrade }) => {
  const [isAlertSent, setIsAlertSent] = useState(false)
  const [emergencyContacts, setEmergencyContacts] = useState([
    { name: 'Family', number: '+1-555-0123' },
    { name: 'Lawyer', number: '+1-555-0456' }
  ])

  const sendAlert = () => {
    if (subscriptionStatus === 'free' && emergencyContacts.length > 1) {
      onUpgrade()
      return
    }

    // Simulate sending alert
    setIsAlertSent(true)
    
    // Get current location (simulated)
    const mockLocation = { lat: 37.7749, lng: -122.4194 }
    
    // Simulate SMS/notification
    console.log('Alert sent:', {
      message: 'Emergency: I am in a police interaction',
      location: mockLocation,
      timestamp: new Date().toISOString(),
      contacts: emergencyContacts
    })

    setTimeout(() => setIsAlertSent(false), 5000)
  }

  return (
    <div className="card">
      <div className="flex items-center mb-4">
        <AlertTriangle className="w-5 h-5 text-accent mr-2" />
        <h3 className="text-lg font-semibold text-white">Emergency Alert</h3>
      </div>

      <div className="space-y-4">
        {/* Alert Button */}
        <button
          onClick={sendAlert}
          disabled={isAlertSent}
          className={`w-full py-4 px-6 rounded-md font-semibold text-lg transition-colors ${
            isAlertSent
              ? 'bg-green-600 text-white cursor-not-allowed'
              : 'bg-red-600 hover:bg-red-700 text-white'
          }`}
        >
          {isAlertSent ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Alert Sent Successfully
            </div>
          ) : (
            'Send Emergency Alert'
          )}
        </button>

        {/* Alert Info */}
        <div className="bg-bg rounded-md p-4">
          <h4 className="font-medium text-white mb-3 text-sm">
            Alert will send:
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center text-white/80">
              <MapPin className="w-4 h-4 mr-2 text-accent" />
              Your current location
            </div>
            <div className="flex items-center text-white/80">
              <Clock className="w-4 h-4 mr-2 text-accent" />
              Timestamp of interaction
            </div>
            <div className="flex items-center text-white/80">
              <Phone className="w-4 h-4 mr-2 text-accent" />
              Emergency message to contacts
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-bg rounded-md p-4">
          <h4 className="font-medium text-white mb-3 text-sm">
            Emergency Contacts
          </h4>
          <div className="space-y-2">
            {emergencyContacts.map((contact, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <div className="text-white/80 text-sm">{contact.name}</div>
                  <div className="text-white/60 text-xs">{contact.number}</div>
                </div>
                {index > 0 && subscriptionStatus === 'free' && (
                  <Crown className="w-4 h-4 text-yellow-400" />
                )}
              </div>
            ))}
          </div>
          
          {subscriptionStatus === 'free' && (
            <div className="mt-3 pt-3 border-t border-white/10">
              <button
                onClick={onUpgrade}
                className="text-accent hover:text-accent/80 text-sm font-medium"
              >
                Upgrade for unlimited contacts →
              </button>
            </div>
          )}
        </div>

        {/* Legal Disclaimer */}
        <div className="text-xs text-white/40">
          ⚠️ Use only in genuine emergencies. False alarms may have legal consequences.
        </div>
      </div>
    </div>
  )
}

export default AlertButton