-- ============================================================================
-- MindEase — Production PostgreSQL Schema & Row-Level Security (RLS)
-- Version: 1.0 (Derived from PRD v1.1 and TRD v1.0)
-- ============================================================================

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- 1. PROFILES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    display_name TEXT NULL,
    avatar_initials TEXT NULL,
    avatar_url TEXT NULL,
    preferred_language TEXT NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'hi')),
    onboarding_completed BOOLEAN DEFAULT false,
    baseline_wellbeing_index SMALLINT NULL CHECK (baseline_wellbeing_index BETWEEN 0 AND 100),
    deletion_requested BOOLEAN DEFAULT false,
    deletion_scheduled_at TIMESTAMPTZ NULL,
    deletion_cancelled_at TIMESTAMPTZ NULL,
    deletion_severity TEXT NULL CHECK (deletion_severity IN ('none', 'serious', 'uncertain')),
    deletion_alert_sent BOOLEAN DEFAULT false,
    notification_opt_out BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Partial index for active deletion window monitoring & scheduled purge
CREATE INDEX IF NOT EXISTS idx_profiles_deletion 
ON public.profiles (deletion_requested, deletion_scheduled_at) 
WHERE deletion_requested = true;

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles RLS Policies
CREATE POLICY "Users can view own profile" 
ON public.profiles FOR SELECT 
USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = id) 
WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile" 
ON public.profiles FOR INSERT 
WITH CHECK (auth.uid() = id);

-- ============================================================================
-- 2. CHECKINS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.checkins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
    type TEXT NOT NULL CHECK (type IN ('initial', 'periodic')),
    wellbeing_index SMALLINT NOT NULL CHECK (wellbeing_index BETWEEN 0 AND 100),
    answers JSONB NOT NULL,
    summary TEXT NULL,
    ai_summary TEXT NULL,
    crisis_flag BOOLEAN NOT NULL DEFAULT false,
    language TEXT NOT NULL DEFAULT 'en',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_checkins_user 
ON public.checkins (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_checkins_crisis 
ON public.checkins (user_id) 
WHERE crisis_flag = true;

-- Enable RLS
ALTER TABLE public.checkins ENABLE ROW LEVEL SECURITY;

-- Checkins RLS Policies
CREATE POLICY "Users can view own checkins" 
ON public.checkins FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create own checkins" 
ON public.checkins FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own checkins" 
ON public.checkins FOR DELETE 
USING (auth.uid() = user_id);

-- ============================================================================
-- 3. CONVERSATIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
    title TEXT NULL,
    language TEXT NOT NULL DEFAULT 'en',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_message_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_conversations_user 
ON public.conversations (user_id, last_message_at DESC);

-- Enable RLS
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;

-- Conversations RLS Policies
CREATE POLICY "Users can view own conversations" 
ON public.conversations FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own conversations" 
ON public.conversations FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own conversations" 
ON public.conversations FOR UPDATE 
USING (auth.uid() = user_id) 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own conversations" 
ON public.conversations FOR DELETE 
USING (auth.uid() = user_id);

-- ============================================================================
-- 4. CHAT_MESSAGES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
    content TEXT NOT NULL,
    attachment_url TEXT NULL,
    attachment_type TEXT NULL CHECK (attachment_type IN ('image', 'pdf', 'document')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_messages_conv 
ON public.chat_messages (conversation_id, created_at ASC);

-- Enable RLS
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Messages RLS Policies
CREATE POLICY "Users can view messages in own conversations" 
ON public.chat_messages FOR SELECT 
USING (
    EXISTS (
        SELECT 1 FROM public.conversations 
        WHERE conversations.id = chat_messages.conversation_id 
        AND conversations.user_id = auth.uid()
    )
);

CREATE POLICY "Users can insert messages in own conversations" 
ON public.chat_messages FOR INSERT 
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.conversations 
        WHERE conversations.id = chat_messages.conversation_id 
        AND conversations.user_id = auth.uid()
    )
);

CREATE POLICY "Users can delete messages in own conversations" 
ON public.chat_messages FOR DELETE 
USING (
    EXISTS (
        SELECT 1 FROM public.conversations 
        WHERE conversations.id = chat_messages.conversation_id 
        AND conversations.user_id = auth.uid()
    )
);

-- ============================================================================
-- 5. DELETION_LOG TABLE (Audit log for 72h window)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.deletion_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    reason TEXT NULL,
    requested_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    cancelled_at TIMESTAMPTZ NULL,
    purged_at TIMESTAMPTZ NULL
);

CREATE INDEX IF NOT EXISTS idx_deletion_log_user 
ON public.deletion_log (user_id);

ALTER TABLE public.deletion_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own deletion log" 
ON public.deletion_log FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own deletion log" 
ON public.deletion_log FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- 6. MONITORING_EVENTS TABLE (Coarse signal logging during 72h deletion window)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.monitoring_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    signal_type TEXT NOT NULL CHECK (signal_type IN ('login', 'resource_tap', 'crisis_flag', 'negative_sentiment')),
    detail JSONB NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_monitoring_events_user 
ON public.monitoring_events (user_id, created_at DESC);

ALTER TABLE public.monitoring_events ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- 7. RESOURCES TABLE (Curated Indian Mental Health Directory)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.resources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category TEXT NOT NULL CHECK (category IN ('helpline', 'chat_support', 'organization')),
    name_key TEXT NOT NULL,
    description_key TEXT NOT NULL,
    phone TEXT NULL,
    hours_key TEXT NOT NULL,
    url TEXT NULL,
    display_order SMALLINT NOT NULL DEFAULT 0,
    active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

-- Public read access for resources
CREATE POLICY "Public read access for active resources" 
ON public.resources FOR SELECT 
USING (active = true);

-- Seed initial curated Indian resources
INSERT INTO public.resources (category, name_key, description_key, phone, hours_key, url, display_order, active)
VALUES
    ('helpline', 'res_kiran_name', 'res_kiran_desc', '1800-599-0019', 'res_24_7', 'https://www.depwd.gov.in', 1, true),
    ('helpline', 'res_telemanas_name', 'res_telemanas_desc', '14416', 'res_24_7', 'https://telemanas.mohfw.gov.in', 2, true),
    ('helpline', 'res_vandrevala_name', 'res_vandrevala_desc', '+91 9999 666 555', 'res_24_7', 'https://www.vandrevalafoundation.com', 3, true),
    ('helpline', 'res_icall_name', 'res_icall_desc', '+91 9152987821', 'res_icall_hours', 'https://icallhelpline.org', 4, true),
    ('helpline', 'res_aasra_name', 'res_aasra_desc', '+91 9820466726', 'res_24_7', 'http://www.aasra.info', 5, true),
    ('chat_support', 'res_mindclan_name', 'res_mindclan_desc', NULL, 'res_online_hours', 'https://themindclan.com', 6, true)
ON CONFLICT DO NOTHING;
