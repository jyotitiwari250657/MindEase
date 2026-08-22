import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserProfile, LanguageCode } from '../types';
import { MockBackendEngine } from '../lib/storage/mockBackend';
import { supabase } from '../lib/supabaseClient';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginWithGoogle: () => Promise<void>;
  signOut: () => void;
  updateProfileName: (name: string) => void;
  updateUserLanguage: (lang: LanguageCode) => void;
  completeOnboarding: (displayName?: string, baselineScore?: number) => void;
  requestDeletion: (reason: string) => void;
  cancelDeletion: () => void;
  hoursRemainingInDeletion: number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check active sessions and sets the user
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        syncProfileWithMock(session.user);
      } else {
        setUser(null);
        setIsLoading(false);
      }
    });

    // Listen for changes on auth state (sign in, sign out, etc.)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        syncProfileWithMock(session.user);
      } else {
        setUser(null);
        setIsLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Helper to bridge real Supabase Auth user with our profile system
  const syncProfileWithMock = (supabaseUser: any) => {
    try {
      const stored = localStorage.getItem('mindease_profile');
      let profile: UserProfile;

      const fullName =
        supabaseUser.user_metadata?.full_name ||
        supabaseUser.user_metadata?.name ||
        supabaseUser.email?.split('@')[0] ||
        'User';

      const initials = fullName
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase() || 'U';

      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          profile = {
            ...parsed,
            id: supabaseUser.id,
            email: supabaseUser.email || parsed.email,
            display_name:
              parsed.display_name && parsed.display_name !== 'Aarav'
                ? parsed.display_name
                : fullName,
            avatar_initials: initials,
            avatar_url: supabaseUser.user_metadata?.avatar_url || parsed.avatar_url || null,
            updated_at: new Date().toISOString(),
          };
        } catch {
          profile = {
            id: supabaseUser.id,
            email: supabaseUser.email || '',
            display_name: fullName,
            avatar_initials: initials,
            avatar_url: supabaseUser.user_metadata?.avatar_url || null,
            preferred_language: 'en',
            onboarding_completed: true,
            baseline_wellbeing_index: 72,
            deletion_requested: false,
            deletion_alert_sent: false,
            notification_opt_out: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
        }
      } else {
        profile = {
          id: supabaseUser.id,
          email: supabaseUser.email || '',
          display_name: fullName,
          avatar_initials: initials,
          avatar_url: supabaseUser.user_metadata?.avatar_url || null,
          preferred_language: 'en',
          onboarding_completed: true,
          baseline_wellbeing_index: 72,
          deletion_requested: false,
          deletion_alert_sent: false,
          notification_opt_out: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
      }

      MockBackendEngine.saveProfile(profile);
      setUser(profile);
    } catch (err) {
      console.error('Error syncing Supabase user profile:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    try {
      const redirectUrl = window.location.origin;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: 'offline',
            prompt: 'select_account',
          },
        },
      });
      if (error) {
        console.error('Google sign-in error:', error.message);
        alert(`Google Sign-In: ${error.message}`);
        setIsLoading(false);
      }
    } catch (err: any) {
      console.warn('Google sign-in exception:', err);
      alert(`Google Sign-In Error: ${err?.message || err}`);
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    try {
      await supabase.auth.signOut();
      setUser(null);
      localStorage.removeItem('mindease_profile');
      sessionStorage.clear();
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfileName = (name: string) => {
    if (!user) return;
    const updated: UserProfile = {
      ...user,
      display_name: name,
      avatar_initials: name ? name.substring(0, 2).toUpperCase() : 'U',
      updated_at: new Date().toISOString(),
    };
    MockBackendEngine.saveProfile(updated);
    setUser(updated);
  };

  const updateUserLanguage = (lang: LanguageCode) => {
    if (!user) return;
    const updated = MockBackendEngine.updateLanguage(lang);
    setUser(updated);
  };

  const completeOnboarding = (displayName?: string, baselineScore?: number) => {
    const updated = MockBackendEngine.completeOnboarding(displayName, baselineScore);
    setUser(updated);
  };

  const requestDeletion = (reason: string) => {
    const updated = MockBackendEngine.requestAccountDeletion(reason);
    setUser(updated);
  };

  const cancelDeletion = () => {
    const updated = MockBackendEngine.cancelAccountDeletion();
    setUser(updated);
  };

  const calculateHoursRemaining = (): number => {
    if (!user?.deletion_requested || !user.deletion_scheduled_at) return 0;
    const scheduledTime = new Date(user.deletion_scheduled_at).getTime();
    const now = Date.now();
    const diffHours = Math.max(0, Math.ceil((scheduledTime - now) / (1000 * 60 * 60)));
    return diffHours;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        loginWithGoogle,
        signOut,
        updateProfileName,
        updateUserLanguage,
        completeOnboarding,
        requestDeletion,
        cancelDeletion,
        hoursRemainingInDeletion: calculateHoursRemaining(),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
