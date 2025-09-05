import React, { createContext, useContext, useEffect, useState } from 'react'
import { userService, subscriptionService } from '../services/database'
import { stripeService } from '../services/stripe'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [subscription, setSubscription] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Initialize auth state
  useEffect(() => {
    initializeAuth()
  }, [])

  const initializeAuth = async () => {
    try {
      setLoading(true)
      const { user } = await userService.getCurrentUser()
      
      if (user) {
        setUser(user)
        await loadUserSubscription(user.id)
      }
    } catch (error) {
      console.error('Error initializing auth:', error)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const loadUserSubscription = async (userId) => {
    try {
      const { data: subscriptionData } = await subscriptionService.getUserSubscription(userId)
      setSubscription(subscriptionData)
    } catch (error) {
      console.error('Error loading subscription:', error)
      // Set default free subscription on error
      setSubscription({
        user_id: userId,
        subscription_status: 'free',
        stripe_customer_id: null,
        stripe_subscription_id: null
      })
    }
  }

  const signUp = async (email, password, metadata = {}) => {
    try {
      setLoading(true)
      setError(null)
      
      const { user, error } = await userService.signUp(email, password, {
        language_preference: 'en',
        ...metadata
      })

      if (error) {
        setError(error.message)
        return { user: null, error }
      }

      setUser(user)
      
      // Initialize free subscription
      if (user) {
        await subscriptionService.updateSubscription(user.id, {
          subscription_status: 'free',
          stripe_customer_id: null,
          stripe_subscription_id: null
        })
        await loadUserSubscription(user.id)
      }

      return { user, error: null }
    } catch (error) {
      setError(error.message)
      return { user: null, error }
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (email, password) => {
    try {
      setLoading(true)
      setError(null)
      
      const { user, error } = await userService.signIn(email, password)

      if (error) {
        setError(error.message)
        return { user: null, error }
      }

      setUser(user)
      
      if (user) {
        await loadUserSubscription(user.id)
      }

      return { user, error: null }
    } catch (error) {
      setError(error.message)
      return { user: null, error }
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    try {
      setLoading(true)
      const { error } = await userService.signOut()
      
      if (!error) {
        setUser(null)
        setSubscription(null)
      }
      
      return { error }
    } catch (error) {
      setError(error.message)
      return { error }
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (updates) => {
    try {
      if (!user) throw new Error('No user logged in')
      
      const { data, error } = await userService.updateProfile(user.id, updates)
      
      if (error) {
        setError(error.message)
        return { data: null, error }
      }

      setUser(prev => ({ ...prev, ...updates }))
      return { data, error: null }
    } catch (error) {
      setError(error.message)
      return { data: null, error }
    }
  }

  const upgradeToPremium = async () => {
    try {
      if (!user) throw new Error('No user logged in')
      
      setLoading(true)
      
      // Create Stripe checkout session
      const session = await stripeService.createCheckoutSession(user.id)
      
      if (session.sessionId === 'cs_mock_session_id') {
        // Mock upgrade for development
        await subscriptionService.updateSubscription(user.id, {
          subscription_status: 'premium',
          stripe_customer_id: 'cus_mock_customer',
          stripe_subscription_id: 'sub_mock_subscription'
        })
        
        setSubscription(prev => ({
          ...prev,
          subscription_status: 'premium'
        }))
        
        return { success: true, error: null }
      }
      
      // Redirect to Stripe checkout
      const { error } = await stripeService.redirectToCheckout(session.sessionId)
      
      return { success: !error, error }
    } catch (error) {
      setError(error.message)
      return { success: false, error }
    } finally {
      setLoading(false)
    }
  }

  const cancelSubscription = async () => {
    try {
      if (!user || !subscription?.stripe_subscription_id) {
        throw new Error('No active subscription to cancel')
      }
      
      setLoading(true)
      
      await stripeService.cancelSubscription(subscription.stripe_subscription_id)
      
      // Update local subscription status
      await subscriptionService.updateSubscription(user.id, {
        subscription_status: 'free',
        stripe_subscription_id: null
      })
      
      setSubscription(prev => ({
        ...prev,
        subscription_status: 'free',
        stripe_subscription_id: null
      }))
      
      return { success: true, error: null }
    } catch (error) {
      setError(error.message)
      return { success: false, error }
    } finally {
      setLoading(false)
    }
  }

  // Helper functions
  const isAuthenticated = !!user
  const isPremium = subscription?.subscription_status === 'premium'
  const isFree = !isPremium

  const value = {
    // State
    user,
    subscription,
    loading,
    error,
    
    // Auth methods
    signUp,
    signIn,
    signOut,
    updateProfile,
    
    // Subscription methods
    upgradeToPremium,
    cancelSubscription,
    
    // Helper properties
    isAuthenticated,
    isPremium,
    isFree,
    
    // Utility methods
    clearError: () => setError(null),
    refreshSubscription: () => user && loadUserSubscription(user.id)
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
