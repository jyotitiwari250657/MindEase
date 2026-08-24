-- ============================================================================
-- MindEase — Production PostgreSQL Schema & Row-Level Security (RLS)
-- Version: 2.0 (Derived from PRD v1.1 and TRD v1.0)
-- Full Alignment with Pan-Indian Multi-Language, AI Companion, 72h Deletion Pipeline
-- ============================================================================

-- 1. Enable Required Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 2. PROFILES TABLE (TRD Section 4.1)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    display_name TEXT NULL CHECK (char_length(display_name) <= 40),
    avatar_initials TEXT NULL CHECK (char_length(avatar_initials) <= 2),
    avatar_url TEXT NULL,
    preferred_language TEXT NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'hi', 'ta', 'bn', 'te', 'mr', 'gu', 'kn')),
    onboarding_completed BOOLEAN NOT NULL DEFAULT false,
    baseline_wellbeing_index SMALLINT NULL CHECK (baseline_wellbeing_index BETWEEN 0 AND 100),
    deletion_requested BOOLEAN NOT NULL DEFAULT false,
    deletion_scheduled_at TIMESTAMPTZ NULL,
    deletion_cancelled_at TIMESTAMPTZ NULL,
    deletion_severity TEXT NULL CHECK (deletion_severity IN ('none', 'serious', 'uncertain')),
    deletion_alert_sent BOOLEAN NOT NULL DEFAULT false,
    notification_opt_out BOOLEAN NOT NULL DEFAULT false,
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
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile" 
ON public.profiles FOR SELECT 
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = id) 
WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile" 
ON public.profiles FOR INSERT 
WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Service role has full access to profiles" ON public.profiles;
CREATE POLICY "Service role has full access to profiles"
ON public.profiles FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 3. CHECKINS TABLE (TRD Section 4.2)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.checkins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
    type TEXT NOT NULL CHECK (type IN ('initial', 'periodic')),
    wellbeing_index SMALLINT NOT NULL CHECK (wellbeing_index BETWEEN 0 AND 100),
    answers JSONB NOT NULL DEFAULT '{}'::jsonb,
    summary TEXT NULL CHECK (char_length(summary) <= 2000),
    ai_summary TEXT NULL,
    crisis_flag BOOLEAN NOT NULL DEFAULT false,
    language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi', 'ta', 'bn', 'te', 'mr', 'gu', 'kn')),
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
DROP POLICY IF EXISTS "Users can view own checkins" ON public.checkins;
CREATE POLICY "Users can view own checkins" 
ON public.checkins FOR SELECT 
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create own checkins" ON public.checkins;
CREATE POLICY "Users can create own checkins" 
ON public.checkins FOR INSERT 
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own checkins" ON public.checkins;
CREATE POLICY "Users can delete own checkins" 
ON public.checkins FOR DELETE 
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Service role has full access to checkins" ON public.checkins;
CREATE POLICY "Service role has full access to checkins"
ON public.checkins FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 4. CONVERSATIONS TABLE (TRD Section 4.3)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
    title TEXT NULL CHECK (char_length(title) <= 100),
    language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi', 'ta', 'bn', 'te', 'mr', 'gu', 'kn')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_message_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_conversations_user 
ON public.conversations (user_id, last_message_at DESC);

-- Enable RLS
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;

-- Conversations RLS Policies
DROP POLICY IF EXISTS "Users can view own conversations" ON public.conversations;
CREATE POLICY "Users can view own conversations" 
ON public.conversations FOR SELECT 
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own conversations" ON public.conversations;
CREATE POLICY "Users can insert own conversations" 
ON public.conversations FOR INSERT 
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own conversations" ON public.conversations;
CREATE POLICY "Users can update own conversations" 
ON public.conversations FOR UPDATE 
USING (auth.uid() = user_id) 
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own conversations" ON public.conversations;
CREATE POLICY "Users can delete own conversations" 
ON public.conversations FOR DELETE 
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Service role has full access to conversations" ON public.conversations;
CREATE POLICY "Service role has full access to conversations"
ON public.conversations FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 5. CHAT_MESSAGES TABLE (TRD Section 4.4)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
    content TEXT NOT NULL CHECK (char_length(content) <= 8000),
    attachment_url TEXT NULL,
    attachment_type TEXT NULL CHECK (attachment_type IN ('image', 'pdf', 'document')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_messages_conv 
ON public.chat_messages (conversation_id, created_at ASC);

-- Enable RLS
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Messages RLS Policies
DROP POLICY IF EXISTS "Users can view messages in own conversations" ON public.chat_messages;
CREATE POLICY "Users can view messages in own conversations" 
ON public.chat_messages FOR SELECT 
USING (
    EXISTS (
        SELECT 1 FROM public.conversations 
        WHERE conversations.id = chat_messages.conversation_id 
        AND conversations.user_id = auth.uid()
    )
);

DROP POLICY IF EXISTS "Users can insert messages in own conversations" ON public.chat_messages;
CREATE POLICY "Users can insert messages in own conversations" 
ON public.chat_messages FOR INSERT 
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.conversations 
        WHERE conversations.id = chat_messages.conversation_id 
        AND conversations.user_id = auth.uid()
    )
);

DROP POLICY IF EXISTS "Users can delete messages in own conversations" ON public.chat_messages;
CREATE POLICY "Users can delete messages in own conversations" 
ON public.chat_messages FOR DELETE 
USING (
    EXISTS (
        SELECT 1 FROM public.conversations 
        WHERE conversations.id = chat_messages.conversation_id 
        AND conversations.user_id = auth.uid()
    )
);

DROP POLICY IF EXISTS "Service role has full access to chat_messages" ON public.chat_messages;
CREATE POLICY "Service role has full access to chat_messages"
ON public.chat_messages FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 6. DELETION_LOG TABLE (Audit log for 72h window - TRD Section 4.5)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.deletion_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    reason TEXT NULL CHECK (char_length(reason) <= 2000),
    requested_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    cancelled_at TIMESTAMPTZ NULL,
    purged_at TIMESTAMPTZ NULL
);

CREATE INDEX IF NOT EXISTS idx_deletion_log_user 
ON public.deletion_log (user_id);

ALTER TABLE public.deletion_log ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own deletion log" ON public.deletion_log;
CREATE POLICY "Users can view own deletion log" 
ON public.deletion_log FOR SELECT 
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own deletion log" ON public.deletion_log;
CREATE POLICY "Users can insert own deletion log" 
ON public.deletion_log FOR INSERT 
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Service role has full access to deletion_log" ON public.deletion_log;
CREATE POLICY "Service role has full access to deletion_log"
ON public.deletion_log FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 7. MONITORING_EVENTS TABLE (Coarse signal logging - TRD Section 4.6)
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

DROP POLICY IF EXISTS "Service role has full access to monitoring_events" ON public.monitoring_events;
CREATE POLICY "Service role has full access to monitoring_events"
ON public.monitoring_events FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 8. RESOURCES TABLE (Curated Indian Mental Health Directory - TRD Section 4.7)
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

CREATE INDEX IF NOT EXISTS idx_resources_active_order 
ON public.resources (active, display_order ASC);

ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access for active resources" ON public.resources;
CREATE POLICY "Public read access for active resources" 
ON public.resources FOR SELECT 
USING (active = true);

DROP POLICY IF EXISTS "Service role has full access to resources" ON public.resources;
CREATE POLICY "Service role has full access to resources"
ON public.resources FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- Seed initial curated Indian resources (TRD Section 4.7)
INSERT INTO public.resources (category, name_key, description_key, phone, hours_key, url, display_order, active)
VALUES
    ('helpline', 'res_telemanas_name', 'res_telemanas_desc', '14416', 'res_24_7', 'https://telemanas.mohfw.gov.in', 1, true),
    ('helpline', 'res_kiran_name', 'res_kiran_desc', '1800-599-0019', 'res_24_7', 'https://www.depwd.gov.in', 2, true),
    ('helpline', 'res_vandrevala_name', 'res_vandrevala_desc', '+91 9999 666 555', 'res_24_7', 'https://www.vandrevalafoundation.com', 3, true),
    ('helpline', 'res_icall_name', 'res_icall_desc', '+91 9152987821', 'res_icall_hours', 'https://icallhelpline.org', 4, true),
    ('helpline', 'res_aasra_name', 'res_aasra_desc', '+91 9820466726', 'res_24_7', 'http://www.aasra.info', 5, true),
    ('helpline', 'res_emergency_name', 'res_emergency_desc', '112', 'res_24_7', 'https://112.gov.in', 6, true),
    ('chat_support', 'res_mindclan_name', 'res_mindclan_desc', NULL, 'res_online_hours', 'https://themindclan.com', 7, true)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- 9. TRIGGERS & AUTOMATION FUNCTIONS
-- ============================================================================

-- Function: Automatic Profile Creation on Google OAuth / Supabase Auth signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
    INSERT INTO public.profiles (
        id,
        email,
        display_name,
        avatar_initials,
        avatar_url,
        preferred_language,
        onboarding_completed
    ) VALUES (
        NEW.id,
        COALESCE(NEW.email, ''),
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(COALESCE(NEW.email, 'user'), '@', 1)),
        UPPER(SUBSTRING(COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', NEW.email, 'ME') FROM 1 FOR 2)),
        NEW.raw_user_meta_data->>'avatar_url',
        COALESCE(NEW.raw_user_meta_data->>'preferred_language', 'en'),
        false
    )
    ON CONFLICT (id) DO UPDATE SET
        email = EXCLUDED.email,
        display_name = COALESCE(public.profiles.display_name, EXCLUDED.display_name),
        avatar_url = COALESCE(public.profiles.avatar_url, EXCLUDED.avatar_url),
        updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function: Update conversation last_message_at on new chat message
CREATE OR REPLACE FUNCTION public.handle_new_chat_message()
RETURNS trigger AS $$
BEGIN
    UPDATE public.conversations
    SET last_message_at = NEW.created_at
    WHERE id = NEW.conversation_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS on_chat_message_inserted ON public.chat_messages;
CREATE TRIGGER on_chat_message_inserted
    AFTER INSERT ON public.chat_messages
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_chat_message();

-- Function: Automatically maintain updated_at on profiles
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_profiles_updated_at ON public.profiles;
CREATE TRIGGER set_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 10. RETENTION & CLEANUP STORED PROCEDURES (TRD Section 4.2, 4.4, 4.8)
-- ============================================================================

-- Daily Cron Procedure 1: Compress 30-day raw check-in answers into summary & purge JSONB
CREATE OR REPLACE FUNCTION public.purge_checkin_raw_answers()
RETURNS void AS $$
BEGIN
    UPDATE public.checkins
    SET answers = '{}'::jsonb,
        summary = COALESCE(summary, 'Historical check-in baseline recorded')
    WHERE created_at < now() - INTERVAL '30 days'
      AND answers != '{}'::jsonb;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Daily Cron Procedure 2: Hard-purge chat messages older than 90 days
CREATE OR REPLACE FUNCTION public.purge_old_chat_messages()
RETURNS void AS $$
BEGIN
    DELETE FROM public.chat_messages
    WHERE created_at < now() - INTERVAL '90 days';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Daily Cron Procedure 3: Hard-purge due account deletions (72h window expired)
CREATE OR REPLACE FUNCTION public.purge_scheduled_deletions()
RETURNS TABLE(purged_user_id UUID) AS $$
BEGIN
    RETURN QUERY
    WITH due_users AS (
        SELECT id FROM public.profiles
        WHERE deletion_requested = true
          AND deletion_scheduled_at <= now()
    ),
    logged AS (
        UPDATE public.deletion_log
        SET purged_at = now()
        WHERE user_id IN (SELECT id FROM due_users)
          AND purged_at IS NULL
    ),
    deleted_messages AS (
        DELETE FROM public.chat_messages
        WHERE conversation_id IN (
            SELECT id FROM public.conversations WHERE user_id IN (SELECT id FROM due_users)
        )
    ),
    deleted_conversations AS (
        DELETE FROM public.conversations
        WHERE user_id IN (SELECT id FROM due_users)
    ),
    deleted_checkins AS (
        DELETE FROM public.checkins
        WHERE user_id IN (SELECT id FROM due_users)
    ),
    deleted_monitoring AS (
        DELETE FROM public.monitoring_events
        WHERE user_id IN (SELECT id FROM due_users)
    ),
    deleted_profiles AS (
        DELETE FROM public.profiles
        WHERE id IN (SELECT id FROM due_users)
        RETURNING id
    )
    SELECT id FROM deleted_profiles;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
