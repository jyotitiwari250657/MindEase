/**
 * MindEase — Supabase REST & Auth Client
 * Zero-dependency native fetch client for Supabase Postgres & Auth
 */

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL ||
  '';

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  '';

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_ANON_KEY.includes('your_supabase') &&
    SUPABASE_URL.startsWith('https://')
);

export interface SupabaseUser {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
  };
}

class SupabaseRestClient {
  private url: string;
  private key: string;

  constructor(url: string, key: string) {
    this.url = url;
    this.key = key;
  }

  getHeaders(accessToken?: string) {
    return {
      'Content-Type': 'application/json',
      apikey: this.key,
      Authorization: `Bearer ${accessToken || this.key}`,
    };
  }

  // Auth: Sign In with Password / Email
  async signInWithOtp(email: string) {
    const res = await fetch(`${this.url}/auth/v1/otp`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ email }),
    });
    return res.json();
  }

  // Database: Query table
  async from(table: string) {
    const endpoint = `${this.url}/rest/v1/${table}`;
    return {
      select: async (query = '*') => {
        const res = await fetch(`${endpoint}?select=${query}`, {
          headers: this.getHeaders(),
        });
        return res.json();
      },
      insert: async (data: any) => {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { ...this.getHeaders(), Prefer: 'return=representation' },
          body: JSON.stringify(data),
        });
        return res.json();
      },
    };
  }
}

export const supabase = new SupabaseRestClient(SUPABASE_URL, SUPABASE_ANON_KEY);
