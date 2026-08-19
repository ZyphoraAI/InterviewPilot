import { createClient, SupabaseClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

function isValidHttpUrl(stringToTest?: string): boolean {
  if (!stringToTest || typeof stringToTest !== 'string') return false;
  const trimmed = stringToTest.trim();
  if (!trimmed) return false;
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return false;
  if (trimmed.includes('your-supabase-project') || trimmed.includes('placeholder')) return false;
  try {
    const parsed = new URL(trimmed);
    return (parsed.protocol === 'http:' || parsed.protocol === 'https:') && parsed.hostname.length > 3;
  } catch {
    return false;
  }
}

export const isSupabaseConfigured = Boolean(
  isValidHttpUrl(rawUrl) && 
  rawKey && 
  rawKey !== 'your-supabase-anon-key' &&
  !rawKey.includes('placeholder')
);

// Create a safe mock auth and query client when Supabase credentials are not provided
const createSafeFallbackClient = () => {
  const dummyAuth = {
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    onAuthStateChange: (_callback: any) => ({
      data: {
        subscription: {
          unsubscribe: () => {},
          id: 'mock-sub-id',
          callback: () => {}
        }
      },
      error: null
    }),
    signInWithPassword: async () => ({ data: { user: null, session: null }, error: null }),
    signUp: async () => ({ data: { user: null, session: null }, error: null }),
    signInWithOAuth: async () => ({ data: { provider: 'google', url: '' }, error: null }),
    resetPasswordForEmail: async () => ({ data: {}, error: null }),
    signOut: async () => ({ error: null })
  };

  const dummyFrom = (_table: string) => {
    const chainable = {
      select: () => chainable,
      insert: () => chainable,
      update: () => chainable,
      delete: () => chainable,
      eq: () => chainable,
      order: () => chainable,
      single: async () => ({ data: null, error: null }),
      then: (resolve: any) => resolve({ data: [], error: null })
    };
    return chainable;
  };

  return {
    auth: dummyAuth,
    from: dummyFrom
  } as unknown as SupabaseClient;
};

let clientInstance: SupabaseClient;

if (isSupabaseConfigured) {
  try {
    clientInstance = createClient(rawUrl, rawKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  } catch (error) {
    console.warn('Failed to initialize Supabase client, falling back to local simulation:', error);
    clientInstance = createSafeFallbackClient();
  }
} else {
  clientInstance = createSafeFallbackClient();
}

export const supabase = clientInstance;
