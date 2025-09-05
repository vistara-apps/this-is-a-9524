# KnowMyRightsAI API Documentation

This document outlines the API integrations and data models used in KnowMyRightsAI.

## 🔗 External API Integrations

### OpenAI API

**Purpose**: Generate state-specific legal content and scripts
**Endpoint**: `https://api.openai.com/v1/chat/completions`
**Model**: `gpt-3.5-turbo`

#### Usage Examples

```javascript
// Generate state-specific rights guide
const stateGuide = await generateStateGuide('California')

// Generate scripts in different languages
const englishScript = await generateScript('english', 'Texas')
const spanishScript = await generateScript('spanish', 'Texas')
```

#### Rate Limits
- 3 requests per minute for free users
- 60 requests per minute for premium users
- Automatic fallback to cached content on rate limit

### Supabase API

**Purpose**: Backend-as-a-Service for data storage and authentication
**Endpoint**: `https://[project-id].supabase.co/rest/v1/`

#### Authentication
```javascript
// Sign up
const { user, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password'
})

// Sign in
const { user, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password'
})
```

#### Database Operations
```javascript
// Get state information
const { data, error } = await supabase
  .from('state_info')
  .select('*')
  .eq('state_name', 'California')
  .single()

// Log user interaction
const { data, error } = await supabase
  .from('user_interaction_logs')
  .insert({
    user_id: userId,
    interaction_type: 'recording',
    recording_url: 'https://...'
  })
```

### Stripe API

**Purpose**: Payment processing and subscription management
**Endpoint**: `https://api.stripe.com/v1/`

#### Subscription Management
```javascript
// Create checkout session
const session = await stripe.checkout.sessions.create({
  payment_method_types: ['card'],
  line_items: [{
    price: 'price_premium_monthly',
    quantity: 1,
  }],
  mode: 'subscription',
  success_url: 'https://yourapp.com/success',
  cancel_url: 'https://yourapp.com/cancel',
})

// Cancel subscription
await stripe.subscriptions.update(subscriptionId, {
  cancel_at_period_end: true
})
```

## 📊 Data Models

### User Model

```typescript
interface User {
  user_id: string          // UUID, references auth.users
  email: string           // User email
  language_preference: 'en' | 'es'  // Default language
  created_at: string      // ISO timestamp
  updated_at: string      // ISO timestamp
}
```

### State Information Model

```typescript
interface StateInfo {
  id: string              // UUID
  state_name: string      // State name (unique)
  rights_guide_content: string    // Markdown content
  script_english: string  // English script
  script_spanish: string  // Spanish script
  recording_laws?: string // Recording-specific laws
  search_seizure_laws?: string    // Search laws
  id_requirements?: string        // ID requirements
  special_notes?: string  // Additional notes
  created_at: string      // ISO timestamp
  updated_at: string      // ISO timestamp
}
```

### User Interaction Log Model

```typescript
interface UserInteractionLog {
  id: string              // UUID
  user_id: string         // References users.user_id
  timestamp: string       // ISO timestamp
  interaction_type: 'recording' | 'alert' | 'guide_view' | 'script_use'
  recording_url?: string  // URL to recording file
  alert_sent: boolean     // Whether alert was sent
  alert_contacts?: string[]       // Array of contact info
  location_data?: object  // Location information
  metadata?: object       // Additional data
  created_at: string      // ISO timestamp
}
```

### Subscription Model

```typescript
interface Subscription {
  id: string              // UUID
  user_id: string         // References users.user_id (unique)
  subscription_status: 'free' | 'premium' | 'cancelled'
  stripe_customer_id?: string     // Stripe customer ID
  stripe_subscription_id?: string // Stripe subscription ID
  current_period_start?: string   // ISO timestamp
  current_period_end?: string     // ISO timestamp
  cancel_at_period_end: boolean   // Cancel flag
  created_at: string      // ISO timestamp
  updated_at: string      // ISO timestamp
}
```

### Emergency Contact Model

```typescript
interface EmergencyContact {
  id: string              // UUID
  user_id: string         // References users.user_id
  name: string            // Contact name
  phone: string           // Phone number
  email?: string          // Email address
  relationship?: string   // Relationship to user
  priority: number        // Priority (1 = highest)
  is_active: boolean      // Active status
  created_at: string      // ISO timestamp
  updated_at: string      // ISO timestamp
}
```

## 🔐 Authentication & Authorization

### Row Level Security (RLS)

All user data is protected by Supabase RLS policies:

```sql
-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON public.users
    FOR SELECT USING (auth.uid() = user_id);

-- Interaction logs are user-specific
CREATE POLICY "Users can view own interaction logs" ON public.user_interaction_logs
    FOR SELECT USING (auth.uid() = user_id);

-- State information is publicly readable
CREATE POLICY "State info is publicly readable" ON public.state_info
    FOR SELECT TO public USING (true);
```

### API Key Management

```javascript
// Environment variables for API keys
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
```

## 📱 Client-Side Services

### Database Service

```javascript
import { userService, stateService, subscriptionService } from './services/database'

// User operations
const { user } = await userService.getCurrentUser()
await userService.updateProfile(userId, { language_preference: 'es' })

// State operations
const { data } = await stateService.getStateInfo('California')
const { data: states } = await stateService.getAllStates()

// Subscription operations
const { data } = await subscriptionService.getUserSubscription(userId)
await subscriptionService.updateSubscription(userId, { subscription_status: 'premium' })
```

### OpenAI Service

```javascript
import { useOpenAI } from './hooks/useOpenAI'

const { generateContent, generateStateGuide, generateScript, loading } = useOpenAI()

// Generate content
const guide = await generateStateGuide('Texas')
const script = await generateScript('spanish', 'California')
```

### Stripe Service

```javascript
import { stripeService } from './services/stripe'

// Create checkout session
const session = await stripeService.createCheckoutSession(userId)
await stripeService.redirectToCheckout(session.sessionId)

// Get subscription status
const status = await stripeService.getSubscriptionStatus(userId)
```

## 🚨 Error Handling

### API Error Responses

```javascript
// Standard error format
{
  error: {
    code: 'RATE_LIMIT_EXCEEDED',
    message: 'API rate limit exceeded',
    details: {
      retryAfter: 60,
      limit: 3,
      remaining: 0
    }
  }
}
```

### Error Handling Patterns

```javascript
try {
  const content = await generateContent(prompt)
  return content
} catch (error) {
  if (error.code === 'insufficient_quota') {
    // Fallback to cached content
    return getCachedContent(prompt)
  }
  throw new Error('Failed to generate content')
}
```

## 📊 Rate Limiting

### OpenAI API Limits
- **Free Tier**: 3 requests/minute, 200 requests/day
- **Premium Tier**: 60 requests/minute, 10,000 requests/day

### Supabase Limits
- **Free Tier**: 500MB database, 2GB bandwidth
- **Pro Tier**: 8GB database, 100GB bandwidth

### Implementation
```javascript
// Rate limiting with exponential backoff
const rateLimiter = {
  attempts: 0,
  maxAttempts: 3,
  baseDelay: 1000,
  
  async execute(fn) {
    try {
      return await fn()
    } catch (error) {
      if (error.status === 429 && this.attempts < this.maxAttempts) {
        const delay = this.baseDelay * Math.pow(2, this.attempts)
        await new Promise(resolve => setTimeout(resolve, delay))
        this.attempts++
        return this.execute(fn)
      }
      throw error
    }
  }
}
```

## 🔍 Monitoring & Analytics

### User Interaction Tracking

```javascript
// Track user interactions
await interactionService.logInteraction(userId, {
  interaction_type: 'guide_view',
  metadata: {
    state: 'California',
    duration: 45000,
    source: 'mobile_app'
  }
})
```

### Performance Monitoring

```javascript
// Track API response times
const startTime = performance.now()
const result = await apiCall()
const duration = performance.now() - startTime

console.log(`API call took ${duration}ms`)
```

## 🧪 Testing

### API Testing

```javascript
// Mock API responses for testing
const mockOpenAI = {
  generateContent: jest.fn().mockResolvedValue('Mock content'),
  generateStateGuide: jest.fn().mockResolvedValue('Mock guide'),
  generateScript: jest.fn().mockResolvedValue('Mock script')
}
```

### Database Testing

```javascript
// Test database operations
describe('State Service', () => {
  test('should fetch state information', async () => {
    const { data, error } = await stateService.getStateInfo('California')
    expect(error).toBeNull()
    expect(data.state_name).toBe('California')
  })
})
```

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)
- [Stripe API Documentation](https://stripe.com/docs/api)
- [React Query Documentation](https://tanstack.com/query/latest) (if implemented)

---

For more detailed implementation examples, see the source code in the `/src/services/` directory.
