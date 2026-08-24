-- ============================================================================
-- MindEase — Production PostgreSQL Schema & Row-Level Security (RLS)
-- Version: 3.0 (Full PRD/TRD with Seamless Anon/Guest & Authenticated Support)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. PROFILES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL DEFAULT '',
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

CREATE INDEX IF NOT EXISTS idx_profiles_deletion 
ON public.profiles (deletion_requested, deletion_scheduled_at) 
WHERE deletion_requested = true;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
DROP POLICY IF EXISTS "Service role has full access to profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow anon and auth select on profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow anon and auth insert on profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow anon and auth update on profiles" ON public.profiles;

CREATE POLICY "Allow anon and auth select on profiles" 
ON public.profiles FOR SELECT 
TO anon, authenticated 
USING (true);

CREATE POLICY "Allow anon and auth insert on profiles" 
ON public.profiles FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

CREATE POLICY "Allow anon and auth update on profiles" 
ON public.profiles FOR UPDATE 
TO anon, authenticated 
USING (true) 
WITH CHECK (true);

CREATE POLICY "Service role has full access to profiles"
ON public.profiles FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 2. CHECKINS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.checkins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('initial', 'periodic')),
    wellbeing_index SMALLINT NOT NULL CHECK (wellbeing_index BETWEEN 0 AND 100),
    answers JSONB NOT NULL DEFAULT '{}'::jsonb,
    summary TEXT NULL CHECK (char_length(summary) <= 2000),
    ai_summary TEXT NULL,
    crisis_flag BOOLEAN NOT NULL DEFAULT false,
    language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi', 'ta', 'bn', 'te', 'mr', 'gu', 'kn')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_checkins_user 
ON public.checkins (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_checkins_crisis 
ON public.checkins (user_id) 
WHERE crisis_flag = true;

ALTER TABLE public.checkins ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own checkins" ON public.checkins;
DROP POLICY IF EXISTS "Users can create own checkins" ON public.checkins;
DROP POLICY IF EXISTS "Users can delete own checkins" ON public.checkins;
DROP POLICY IF EXISTS "Service role has full access to checkins" ON public.checkins;
DROP POLICY IF EXISTS "Allow anon and auth select on checkins" ON public.checkins;
DROP POLICY IF EXISTS "Allow anon and auth insert on checkins" ON public.checkins;
DROP POLICY IF EXISTS "Allow anon and auth delete on checkins" ON public.checkins;

CREATE POLICY "Allow anon and auth select on checkins" 
ON public.checkins FOR SELECT 
TO anon, authenticated 
USING (true);

CREATE POLICY "Allow anon and auth insert on checkins" 
ON public.checkins FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

CREATE POLICY "Allow anon and auth delete on checkins" 
ON public.checkins FOR DELETE 
TO anon, authenticated 
USING (true);

CREATE POLICY "Service role has full access to checkins"
ON public.checkins FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 3. CONVERSATIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    title TEXT NULL CHECK (char_length(title) <= 100),
    language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi', 'ta', 'bn', 'te', 'mr', 'gu', 'kn')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_message_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_conversations_user 
ON public.conversations (user_id, last_message_at DESC);

ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own conversations" ON public.conversations;
DROP POLICY IF EXISTS "Users can insert own conversations" ON public.conversations;
DROP POLICY IF EXISTS "Users can update own conversations" ON public.conversations;
DROP POLICY IF EXISTS "Users can delete own conversations" ON public.conversations;
DROP POLICY IF EXISTS "Service role has full access to conversations" ON public.conversations;
DROP POLICY IF EXISTS "Allow anon and auth select on conversations" ON public.conversations;
DROP POLICY IF EXISTS "Allow anon and auth insert on conversations" ON public.conversations;
DROP POLICY IF EXISTS "Allow anon and auth update on conversations" ON public.conversations;
DROP POLICY IF EXISTS "Allow anon and auth delete on conversations" ON public.conversations;

CREATE POLICY "Allow anon and auth select on conversations" 
ON public.conversations FOR SELECT 
TO anon, authenticated 
USING (true);

CREATE POLICY "Allow anon and auth insert on conversations" 
ON public.conversations FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

CREATE POLICY "Allow anon and auth update on conversations" 
ON public.conversations FOR UPDATE 
TO anon, authenticated 
USING (true) 
WITH CHECK (true);

CREATE POLICY "Allow anon and auth delete on conversations" 
ON public.conversations FOR DELETE 
TO anon, authenticated 
USING (true);

CREATE POLICY "Service role has full access to conversations"
ON public.conversations FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 4. CHAT_MESSAGES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
    content TEXT NOT NULL CHECK (char_length(content) <= 8000),
    attachment_url TEXT NULL,
    attachment_type TEXT NULL CHECK (attachment_type IN ('image', 'pdf', 'document')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_messages_conv 
ON public.chat_messages (conversation_id, created_at ASC);

ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view messages in own conversations" ON public.chat_messages;
DROP POLICY IF EXISTS "Users can insert messages in own conversations" ON public.chat_messages;
DROP POLICY IF EXISTS "Users can delete messages in own conversations" ON public.chat_messages;
DROP POLICY IF EXISTS "Service role has full access to chat_messages" ON public.chat_messages;
DROP POLICY IF EXISTS "Allow anon and auth select on chat_messages" ON public.chat_messages;
DROP POLICY IF EXISTS "Allow anon and auth insert on chat_messages" ON public.chat_messages;
DROP POLICY IF EXISTS "Allow anon and auth delete on chat_messages" ON public.chat_messages;

CREATE POLICY "Allow anon and auth select on chat_messages" 
ON public.chat_messages FOR SELECT 
TO anon, authenticated 
USING (true);

CREATE POLICY "Allow anon and auth insert on chat_messages" 
ON public.chat_messages FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

CREATE POLICY "Allow anon and auth delete on chat_messages" 
ON public.chat_messages FOR DELETE 
TO anon, authenticated 
USING (true);

CREATE POLICY "Service role has full access to chat_messages"
ON public.chat_messages FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 5. DELETION_LOG TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.deletion_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
DROP POLICY IF EXISTS "Users can insert own deletion log" ON public.deletion_log;
DROP POLICY IF EXISTS "Service role has full access to deletion_log" ON public.deletion_log;
DROP POLICY IF EXISTS "Allow anon and auth select on deletion_log" ON public.deletion_log;
DROP POLICY IF EXISTS "Allow anon and auth insert on deletion_log" ON public.deletion_log;

CREATE POLICY "Allow anon and auth select on deletion_log" 
ON public.deletion_log FOR SELECT 
TO anon, authenticated 
USING (true);

CREATE POLICY "Allow anon and auth insert on deletion_log" 
ON public.deletion_log FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

CREATE POLICY "Service role has full access to deletion_log"
ON public.deletion_log FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 6. MONITORING_EVENTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.monitoring_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    signal_type TEXT NOT NULL CHECK (signal_type IN ('login', 'resource_tap', 'crisis_flag', 'negative_sentiment')),
    detail JSONB NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_monitoring_events_user 
ON public.monitoring_events (user_id, created_at DESC);

ALTER TABLE public.monitoring_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Service role has full access to monitoring_events" ON public.monitoring_events;
DROP POLICY IF EXISTS "Allow anon and auth insert on monitoring_events" ON public.monitoring_events;

CREATE POLICY "Allow anon and auth insert on monitoring_events" 
ON public.monitoring_events FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

CREATE POLICY "Service role has full access to monitoring_events"
ON public.monitoring_events FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 7. RESOURCES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.resources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
DROP POLICY IF EXISTS "Service role has full access to resources" ON public.resources;

CREATE POLICY "Public read access for active resources" 
ON public.resources FOR SELECT 
TO anon, authenticated 
USING (active = true);

CREATE POLICY "Service role has full access to resources"
ON public.resources FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- 8. TRIGGERS & PROCEDURES
-- ============================================================================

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
