-- ============================================================================
-- Migration: 20260824000001_enable_live_sync_rls
-- Allow instant live sync for chats, checkins, conversations, and profiles
-- ============================================================================

-- 1. Profiles RLS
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

-- 2. Conversations RLS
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

-- 3. Chat Messages RLS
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

-- 4. Checkins RLS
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
