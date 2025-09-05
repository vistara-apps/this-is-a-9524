/**
 * Stripe Payment Service for KnowMyRightsAI
 * Handles subscription management and payment processing
 */

const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

// Mock Stripe for development when not configured
const mockStripe = {
  redirectToCheckout: async (options) => {
    console.log('Mock Stripe checkout:', options)
    // Simulate successful payment for development
    await new Promise(resolve => setTimeout(resolve, 2000))
    return { error: null }
  },
  
  createPaymentMethod: async (options) => {
    console.log('Mock payment method creation:', options)
    return {
      paymentMethod: {
        id: 'pm_mock_payment_method',
        type: 'card'
      },
      error: null
    }
  }
}

// Initialize Stripe
let stripe = null
if (STRIPE_PUBLISHABLE_KEY) {
  // Dynamic import to avoid loading Stripe when not needed
  import('@stripe/stripe-js').then(({ loadStripe }) => {
    loadStripe(STRIPE_PUBLISHABLE_KEY).then(stripeInstance => {
      stripe = stripeInstance
    })
  })
} else {
  console.warn('Stripe not configured - using mock payment system')
  stripe = mockStripe
}

export const stripeService = {
  /**
   * Create a checkout session for premium subscription
   */
  async createCheckoutSession(userId, priceId = 'price_premium_monthly') {
    try {
      // In a real app, this would call your backend API
      // For now, we'll simulate the checkout process
      
      if (!stripe || stripe === mockStripe) {
        // Mock checkout for development
        console.log('Mock checkout session created for user:', userId)
        return {
          sessionId: 'cs_mock_session_id',
          url: '#mock-checkout'
        }
      }

      // This would typically be a call to your backend
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          priceId,
          successUrl: `${window.location.origin}/success`,
          cancelUrl: `${window.location.origin}/cancel`
        })
      })

      const session = await response.json()
      return session
      
    } catch (error) {
      console.error('Error creating checkout session:', error)
      throw new Error('Failed to create checkout session')
    }
  },

  /**
   * Redirect to Stripe Checkout
   */
  async redirectToCheckout(sessionId) {
    try {
      if (!stripe) {
        throw new Error('Stripe not initialized')
      }

      if (stripe === mockStripe) {
        // Mock redirect for development
        alert('Mock payment successful! 🎉 You are now a Premium user.')
        return { error: null }
      }

      const { error } = await stripe.redirectToCheckout({ sessionId })
      
      if (error) {
        console.error('Stripe checkout error:', error)
        throw new Error(error.message)
      }

      return { error: null }
      
    } catch (error) {
      console.error('Error redirecting to checkout:', error)
      return { error }
    }
  },

  /**
   * Create a payment method for future use
   */
  async createPaymentMethod(cardElement) {
    try {
      if (!stripe) {
        throw new Error('Stripe not initialized')
      }

      if (stripe === mockStripe) {
        return await stripe.createPaymentMethod({ type: 'card' })
      }

      const { paymentMethod, error } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
      })

      return { paymentMethod, error }
      
    } catch (error) {
      console.error('Error creating payment method:', error)
      return { paymentMethod: null, error }
    }
  },

  /**
   * Get subscription status from your backend
   */
  async getSubscriptionStatus(userId) {
    try {
      // This would typically call your backend API
      const response = await fetch(`/api/subscription-status/${userId}`)
      
      if (!response.ok) {
        // Fallback to mock data
        return {
          status: 'free',
          currentPeriodEnd: null,
          cancelAtPeriodEnd: false
        }
      }

      return await response.json()
      
    } catch (error) {
      console.error('Error fetching subscription status:', error)
      // Return free tier as fallback
      return {
        status: 'free',
        currentPeriodEnd: null,
        cancelAtPeriodEnd: false
      }
    }
  },

  /**
   * Cancel subscription
   */
  async cancelSubscription(subscriptionId) {
    try {
      const response = await fetch(`/api/cancel-subscription`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subscriptionId })
      })

      if (!response.ok) {
        throw new Error('Failed to cancel subscription')
      }

      return await response.json()
      
    } catch (error) {
      console.error('Error canceling subscription:', error)
      throw error
    }
  },

  /**
   * Update payment method
   */
  async updatePaymentMethod(customerId, paymentMethodId) {
    try {
      const response = await fetch(`/api/update-payment-method`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ customerId, paymentMethodId })
      })

      if (!response.ok) {
        throw new Error('Failed to update payment method')
      }

      return await response.json()
      
    } catch (error) {
      console.error('Error updating payment method:', error)
      throw error
    }
  }
}

// Pricing configuration
export const PRICING = {
  PREMIUM_MONTHLY: {
    id: 'price_premium_monthly',
    amount: 299, // $2.99 in cents
    currency: 'usd',
    interval: 'month',
    name: 'Premium Monthly'
  },
  PREMIUM_YEARLY: {
    id: 'price_premium_yearly',
    amount: 2999, // $29.99 in cents (save ~17%)
    currency: 'usd',
    interval: 'year',
    name: 'Premium Yearly'
  }
}

// Feature flags based on subscription status
export const FEATURES = {
  FREE: {
    maxRecordings: 3,
    maxAlerts: 1,
    languages: ['en'],
    stateGuides: 'basic',
    customerSupport: 'community'
  },
  PREMIUM: {
    maxRecordings: Infinity,
    maxAlerts: Infinity,
    languages: ['en', 'es'],
    stateGuides: 'advanced',
    customerSupport: 'priority',
    offlineAccess: true,
    customScripts: true
  }
}

export default stripeService
