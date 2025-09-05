import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Using mock mode.')
}

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Database schema types for TypeScript-like documentation
export const TABLES = {
  USERS: 'users',
  STATE_INFO: 'state_info',
  USER_INTERACTION_LOGS: 'user_interaction_logs',
  SUBSCRIPTIONS: 'subscriptions'
}

// Mock data for development when Supabase is not configured
export const MOCK_STATE_DATA = {
  'California': {
    stateName: 'California',
    rightsGuideContent: `**California-Specific Legal Rights:**

• **Recording Rights**: California is a two-party consent state for private conversations, but you can record police in public spaces where there's no expectation of privacy.

• **Vehicle Searches**: Police need probable cause, a warrant, or your consent to search your vehicle. You can clearly state "I do not consent to any searches."

• **Stop and Identify**: California does not have a "stop and identify" law. You're only required to provide identification if lawfully arrested.

• **Immigration Status**: Under California's sanctuary state laws, local police generally cannot detain you solely based on immigration status.

• **Miranda Rights**: Must be read before custodial interrogation. If not read, statements may be inadmissible in court.`,
    scriptEnglish: '"Officer, I am exercising my right to remain silent. I do not consent to any searches. Am I free to leave? I would like to speak with an attorney."',
    scriptSpanish: '"Oficial, estoy ejerciendo mi derecho a permanecer en silencio. No consiento ningún registro. ¿Soy libre de irme? Me gustaría hablar con un abogado."'
  },
  'Texas': {
    stateName: 'Texas',
    rightsGuideContent: `**Texas-Specific Legal Rights:**

• **Recording Rights**: Texas is a one-party consent state. You can record police interactions in public spaces.

• **Stop and Identify**: Texas has a "stop and identify" law. If lawfully detained, you must provide your name, but not necessarily ID.

• **Vehicle Searches**: Police need probable cause, a warrant, or consent. Texas has specific rules about searches incident to arrest.

• **Open Carry**: Texas allows open carry with proper licensing. Inform officers immediately if you're carrying.

• **Castle Doctrine**: Strong self-defense laws, but doesn't apply to police interactions.`,
    scriptEnglish: '"Officer, I am exercising my right to remain silent. I do not consent to any searches. Am I being detained or am I free to leave? I want to speak with a lawyer."',
    scriptSpanish: '"Oficial, estoy ejerciendo mi derecho a permanecer en silencio. No consiento ningún registro. ¿Estoy detenido o soy libre de irme? Quiero hablar con un abogado."'
  },
  'New York': {
    stateName: 'New York',
    rightsGuideContent: `**New York-Specific Legal Rights:**

• **Recording Rights**: New York is a one-party consent state. Recording police in public is generally allowed.

• **Stop and Frisk**: Police can stop and frisk with reasonable suspicion, but you can state you don't consent.

• **Vehicle Searches**: Police need probable cause, warrant, or consent. New York has specific DUI checkpoint laws.

• **Right to Counsel**: New York provides strong right to counsel protections, including during questioning.

• **Marijuana Laws**: Personal use is decriminalized, but public use restrictions apply.`,
    scriptEnglish: '"Officer, I am invoking my right to remain silent. I do not consent to any searches. Am I free to go? I want to contact my attorney."',
    scriptSpanish: '"Oficial, estoy invocando mi derecho a permanecer en silencio. No consiento ningún registro. ¿Puedo irme? Quiero contactar a mi abogado."'
  }
}

// Default fallback for states not in mock data
export const DEFAULT_STATE_DATA = {
  stateName: 'General',
  rightsGuideContent: `**Your Constitutional Rights During Police Interactions:**

• **Fifth Amendment**: Right to remain silent. You don't have to answer questions beyond providing identification when legally required.

• **Fourth Amendment**: Protection against unreasonable searches. Police generally need a warrant or your consent.

• **First Amendment**: Right to record police in public spaces (varies by state).

• **Sixth Amendment**: Right to an attorney. Clearly state "I want a lawyer" if arrested.

• **Fourteenth Amendment**: Equal protection under the law regardless of race, ethnicity, or background.`,
  scriptEnglish: '"Officer, I am exercising my constitutional right to remain silent. I do not consent to any searches. Am I free to leave? I want to speak with an attorney."',
  scriptSpanish: '"Oficial, estoy ejerciendo mi derecho constitucional a permanecer en silencio. No consiento ningún registro. ¿Soy libre de irme? Quiero hablar con un abogado."'
}
