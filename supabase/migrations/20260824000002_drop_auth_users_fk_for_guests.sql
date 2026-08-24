-- ============================================================================
-- Migration: 20260824000002_drop_auth_users_fk_for_guests
-- Allow guest/demo users to insert without requiring pre-existing auth.users row
-- ============================================================================

-- Drop foreign key on profiles.id if exists
ALTER TABLE public.profiles 
DROP CONSTRAINT IF EXISTS profiles_id_fkey;

-- Drop foreign key on conversations.user_id if exists to allow flexible guest session linking
ALTER TABLE public.conversations 
DROP CONSTRAINT IF EXISTS conversations_user_id_fkey;

-- Drop foreign key on checkins.user_id if exists
ALTER TABLE public.checkins 
DROP CONSTRAINT IF EXISTS checkins_user_id_fkey;
