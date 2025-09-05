-- KnowMyRightsAI Database Schema
-- This file contains the complete database schema for Supabase

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT,
    language_preference TEXT DEFAULT 'en' CHECK (language_preference IN ('en', 'es')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- State information table
CREATE TABLE IF NOT EXISTS public.state_info (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    state_name TEXT UNIQUE NOT NULL,
    rights_guide_content TEXT NOT NULL,
    script_english TEXT NOT NULL,
    script_spanish TEXT NOT NULL,
    recording_laws TEXT,
    search_seizure_laws TEXT,
    id_requirements TEXT,
    special_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User interaction logs table
CREATE TABLE IF NOT EXISTS public.user_interaction_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    interaction_type TEXT CHECK (interaction_type IN ('recording', 'alert', 'guide_view', 'script_use')),
    recording_url TEXT,
    alert_sent BOOLEAN DEFAULT FALSE,
    alert_contacts TEXT[], -- Array of contact information
    location_data JSONB, -- Store location information
    metadata JSONB, -- Additional interaction data
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subscriptions table
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE UNIQUE,
    subscription_status TEXT DEFAULT 'free' CHECK (subscription_status IN ('free', 'premium', 'cancelled')),
    stripe_customer_id TEXT,
    stripe_subscription_id TEXT,
    current_period_start TIMESTAMP WITH TIME ZONE,
    current_period_end TIMESTAMP WITH TIME ZONE,
    cancel_at_period_end BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Emergency contacts table
CREATE TABLE IF NOT EXISTS public.emergency_contacts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    relationship TEXT,
    priority INTEGER DEFAULT 1, -- 1 = highest priority
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User preferences table
CREATE TABLE IF NOT EXISTS public.user_preferences (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE UNIQUE,
    default_state TEXT,
    auto_record BOOLEAN DEFAULT FALSE,
    notification_preferences JSONB DEFAULT '{"email": true, "push": true}',
    privacy_settings JSONB DEFAULT '{"location_tracking": true, "analytics": true}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_state_info_name ON public.state_info(state_name);
CREATE INDEX IF NOT EXISTS idx_interaction_logs_user_id ON public.user_interaction_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_interaction_logs_timestamp ON public.user_interaction_logs(timestamp);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_stripe_customer ON public.subscriptions(stripe_customer_id);
CREATE INDEX IF NOT EXISTS idx_emergency_contacts_user_id ON public.emergency_contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_user_preferences_user_id ON public.user_preferences(user_id);

-- Row Level Security (RLS) policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_interaction_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.emergency_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON public.users
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile" ON public.users
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Interaction logs policies
CREATE POLICY "Users can view own interaction logs" ON public.user_interaction_logs
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own interaction logs" ON public.user_interaction_logs
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Subscriptions policies
CREATE POLICY "Users can view own subscription" ON public.subscriptions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own subscription" ON public.subscriptions
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own subscription" ON public.subscriptions
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Emergency contacts policies
CREATE POLICY "Users can manage own emergency contacts" ON public.emergency_contacts
    FOR ALL USING (auth.uid() = user_id);

-- User preferences policies
CREATE POLICY "Users can manage own preferences" ON public.user_preferences
    FOR ALL USING (auth.uid() = user_id);

-- State info is publicly readable
CREATE POLICY "State info is publicly readable" ON public.state_info
    FOR SELECT TO public USING (true);

-- Functions for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at columns
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_state_info_updated_at BEFORE UPDATE ON public.state_info
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at BEFORE UPDATE ON public.subscriptions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_emergency_contacts_updated_at BEFORE UPDATE ON public.emergency_contacts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_preferences_updated_at BEFORE UPDATE ON public.user_preferences
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert initial state data
INSERT INTO public.state_info (state_name, rights_guide_content, script_english, script_spanish) VALUES
('California', 
'**California-Specific Legal Rights:**

• **Recording Rights**: California is a two-party consent state for private conversations, but you can record police in public spaces where there''s no expectation of privacy.

• **Vehicle Searches**: Police need probable cause, a warrant, or your consent to search your vehicle. You can clearly state "I do not consent to any searches."

• **Stop and Identify**: California does not have a "stop and identify" law. You''re only required to provide identification if lawfully arrested.

• **Immigration Status**: Under California''s sanctuary state laws, local police generally cannot detain you solely based on immigration status.

• **Miranda Rights**: Must be read before custodial interrogation. If not read, statements may be inadmissible in court.',

'"Officer, I am exercising my right to remain silent. I do not consent to any searches. Am I free to leave? I would like to speak with an attorney."',

'"Oficial, estoy ejerciendo mi derecho a permanecer en silencio. No consiento ningún registro. ¿Soy libre de irme? Me gustaría hablar con un abogado."'),

('Texas',
'**Texas-Specific Legal Rights:**

• **Recording Rights**: Texas is a one-party consent state. You can record police interactions in public spaces.

• **Stop and Identify**: Texas has a "stop and identify" law. If lawfully detained, you must provide your name, but not necessarily ID.

• **Vehicle Searches**: Police need probable cause, a warrant, or consent. Texas has specific rules about searches incident to arrest.

• **Open Carry**: Texas allows open carry with proper licensing. Inform officers immediately if you''re carrying.

• **Castle Doctrine**: Strong self-defense laws, but doesn''t apply to police interactions.',

'"Officer, I am exercising my right to remain silent. I do not consent to any searches. Am I being detained or am I free to leave? I want to speak with a lawyer."',

'"Oficial, estoy ejerciendo mi derecho a permanecer en silencio. No consiento ningún registro. ¿Estoy detenido o soy libre de irme? Quiero hablar con un abogado."'),

('New York',
'**New York-Specific Legal Rights:**

• **Recording Rights**: New York is a one-party consent state. Recording police in public is generally allowed.

• **Stop and Frisk**: Police can stop and frisk with reasonable suspicion, but you can state you don''t consent.

• **Vehicle Searches**: Police need probable cause, warrant, or consent. New York has specific DUI checkpoint laws.

• **Right to Counsel**: New York provides strong right to counsel protections, including during questioning.

• **Marijuana Laws**: Personal use is decriminalized, but public use restrictions apply.',

'"Officer, I am invoking my right to remain silent. I do not consent to any searches. Am I free to go? I want to contact my attorney."',

'"Oficial, estoy invocando mi derecho a permanecer en silencio. No consiento ningún registro. ¿Puedo irme? Quiero contactar a mi abogado."')

ON CONFLICT (state_name) DO NOTHING;
