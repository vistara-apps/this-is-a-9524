import { supabase, TABLES, MOCK_STATE_DATA, DEFAULT_STATE_DATA } from '../lib/supabase'

/**
 * Database service layer for KnowMyRightsAI
 * Handles all database operations with fallback to mock data
 */

// User Management
export const userService = {
  async getCurrentUser() {
    if (!supabase) {
      return { user: null, session: null }
    }
    
    try {
      const { data: { user }, error } = await supabase.auth.getUser()
      if (error) throw error
      return { user, session: null }
    } catch (error) {
      console.error('Error getting current user:', error)
      return { user: null, session: null }
    }
  },

  async signUp(email, password, metadata = {}) {
    if (!supabase) {
      // Mock signup for development
      return {
        user: { id: 'mock-user-id', email, ...metadata },
        error: null
      }
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata
        }
      })
      return { user: data.user, error }
    } catch (error) {
      console.error('Error signing up:', error)
      return { user: null, error }
    }
  },

  async signIn(email, password) {
    if (!supabase) {
      // Mock signin for development
      return {
        user: { id: 'mock-user-id', email },
        error: null
      }
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      return { user: data.user, error }
    } catch (error) {
      console.error('Error signing in:', error)
      return { user: null, error }
    }
  },

  async signOut() {
    if (!supabase) return { error: null }

    try {
      const { error } = await supabase.auth.signOut()
      return { error }
    } catch (error) {
      console.error('Error signing out:', error)
      return { error }
    }
  },

  async updateProfile(userId, updates) {
    if (!supabase) {
      console.log('Mock profile update:', { userId, updates })
      return { data: { ...updates }, error: null }
    }

    try {
      const { data, error } = await supabase
        .from(TABLES.USERS)
        .update(updates)
        .eq('user_id', userId)
        .select()
        .single()

      return { data, error }
    } catch (error) {
      console.error('Error updating profile:', error)
      return { data: null, error }
    }
  }
}

// State Information Service
export const stateService = {
  async getStateInfo(stateName) {
    if (!supabase) {
      // Return mock data for development
      return {
        data: MOCK_STATE_DATA[stateName] || DEFAULT_STATE_DATA,
        error: null
      }
    }

    try {
      const { data, error } = await supabase
        .from(TABLES.STATE_INFO)
        .select('*')
        .eq('state_name', stateName)
        .single()

      if (error && error.code === 'PGRST116') {
        // No data found, return default
        return { data: DEFAULT_STATE_DATA, error: null }
      }

      return { data, error }
    } catch (error) {
      console.error('Error fetching state info:', error)
      return { data: DEFAULT_STATE_DATA, error }
    }
  },

  async getAllStates() {
    if (!supabase) {
      // Return mock states for development
      return {
        data: Object.keys(MOCK_STATE_DATA).map(state => ({ state_name: state })),
        error: null
      }
    }

    try {
      const { data, error } = await supabase
        .from(TABLES.STATE_INFO)
        .select('state_name')
        .order('state_name')

      return { data, error }
    } catch (error) {
      console.error('Error fetching states:', error)
      return { data: [], error }
    }
  }
}

// User Interaction Logs Service
export const interactionService = {
  async logInteraction(userId, interactionData) {
    if (!supabase) {
      console.log('Mock interaction log:', { userId, interactionData })
      return { data: { id: 'mock-log-id', ...interactionData }, error: null }
    }

    try {
      const { data, error } = await supabase
        .from(TABLES.USER_INTERACTION_LOGS)
        .insert({
          user_id: userId,
          timestamp: new Date().toISOString(),
          ...interactionData
        })
        .select()
        .single()

      return { data, error }
    } catch (error) {
      console.error('Error logging interaction:', error)
      return { data: null, error }
    }
  },

  async getUserInteractions(userId, limit = 10) {
    if (!supabase) {
      // Return mock interactions for development
      return {
        data: [
          {
            id: 'mock-1',
            timestamp: new Date().toISOString(),
            recording_url: null,
            alert_sent: false
          }
        ],
        error: null
      }
    }

    try {
      const { data, error } = await supabase
        .from(TABLES.USER_INTERACTION_LOGS)
        .select('*')
        .eq('user_id', userId)
        .order('timestamp', { ascending: false })
        .limit(limit)

      return { data, error }
    } catch (error) {
      console.error('Error fetching user interactions:', error)
      return { data: [], error }
    }
  }
}

// Subscription Service
export const subscriptionService = {
  async getUserSubscription(userId) {
    if (!supabase) {
      // Return mock subscription for development
      return {
        data: {
          user_id: userId,
          subscription_status: 'free',
          stripe_customer_id: null,
          stripe_subscription_id: null
        },
        error: null
      }
    }

    try {
      const { data, error } = await supabase
        .from(TABLES.SUBSCRIPTIONS)
        .select('*')
        .eq('user_id', userId)
        .single()

      return { data, error }
    } catch (error) {
      if (error.code === 'PGRST116') {
        // No subscription found, return free tier
        return {
          data: {
            user_id: userId,
            subscription_status: 'free',
            stripe_customer_id: null,
            stripe_subscription_id: null
          },
          error: null
        }
      }
      console.error('Error fetching subscription:', error)
      return { data: null, error }
    }
  },

  async updateSubscription(userId, subscriptionData) {
    if (!supabase) {
      console.log('Mock subscription update:', { userId, subscriptionData })
      return { data: subscriptionData, error: null }
    }

    try {
      const { data, error } = await supabase
        .from(TABLES.SUBSCRIPTIONS)
        .upsert({
          user_id: userId,
          ...subscriptionData,
          updated_at: new Date().toISOString()
        })
        .select()
        .single()

      return { data, error }
    } catch (error) {
      console.error('Error updating subscription:', error)
      return { data: null, error }
    }
  }
}

// Database initialization and health check
export const dbService = {
  async healthCheck() {
    if (!supabase) {
      return { healthy: false, message: 'Supabase not configured - using mock mode' }
    }

    try {
      const { data, error } = await supabase
        .from(TABLES.STATE_INFO)
        .select('count')
        .limit(1)

      return { 
        healthy: !error, 
        message: error ? error.message : 'Database connection healthy' 
      }
    } catch (error) {
      return { healthy: false, message: error.message }
    }
  }
}
