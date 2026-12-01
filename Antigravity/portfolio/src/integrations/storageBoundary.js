/**
 * Storage & Auth Integration Boundary (M1 Preparation -> Future Supabase Backend).
 *
 * IMPORTANT SECURITY & ARCHITECTURE NOTES:
 * 1. Static frontend builds (React + Vite on Netlify) CANNOT provide reliable permanent
 *    online file storage on their own.
 * 2. Local browser uploads in M1 use in-memory `URL.createObjectURL` + optional metadata
 *    persistence in `localStorage` for UI/workflow preparation ONLY.
 * 3. Never place Supabase service-role keys, admin secrets, or bypass credentials in client code.
 * 4. When connecting Supabase in a later milestone, configure ONLY public client env vars:
 *    - `VITE_SUPABASE_URL`
 *    - `VITE_SUPABASE_ANON_KEY`
 *    And enforce access control via Supabase Auth + PostgreSQL Row Level Security (RLS)
 *    + Storage Bucket policies (`visibility = 'public'` for public SELECT; authenticated owner
 *    UID checks for INSERT/UPDATE/DELETE).
 */

export const STORAGE_MODE = 'local-session-preparation';

export const supabaseBoundarySpec = {
  connected: false,
  mode: STORAGE_MODE,
  requiredEnvVars: ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY'],
  plannedTables: {
    resourcesTable: 'portfolio_resources',
    storageBucket: 'portfolio-assets'
  },
  plannedPolicies: [
    'Anonymous SELECT allowed only where visibility = "public"',
    'INSERT / UPDATE / DELETE restricted to authenticated portfolio owner via RLS',
    'Private files served strictly via short-lived signed URLs after session verification'
  ]
};

/**
 * Stub adapter defining the async contract that a future Supabase client will implement.
 * Intentionally throws if invoked before backend configuration so nothing fakes online persistence.
 */
export const supabaseStorageStub = {
  async getSession() {
    return { authenticated: false, user: null, mode: STORAGE_MODE };
  },
  async signInWithEmail() {
    throw new Error('Supabase Auth is not connected in M1 static preparation mode.');
  },
  async signOut() {
    return { ok: true };
  },
  async uploadResource() {
    throw new Error(
      'Online storage upload is not connected in M1. Files added in Admin live in local browser session memory only.'
    );
  },
  async updateMetadata() {
    throw new Error('Remote metadata sync requires Supabase integration.');
  },
  async deleteResource() {
    throw new Error('Remote deletion requires Supabase integration.');
  }
};
