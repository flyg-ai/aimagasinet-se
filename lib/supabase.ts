import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { RETIRED_SLUGS } from '../redirects.retired.mjs';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

/** Gömmer borttagna sidor (redirects.retired.mjs) i alla publika läsningar av
 *  articles: topplistor, sitemap, sök, relaterat och senaste. Admin använder
 *  supabaseAdmin() och ser dem fortfarande. */
export function hideRetired(input: string): string {
  const u = new URL(input);
  if (!u.pathname.endsWith('/rest/v1/articles') || RETIRED_SLUGS.length === 0) return input;
  u.searchParams.append('slug', `not.in.(${RETIRED_SLUGS.join(',')})`);
  return u.toString();
}

const publicFetch: typeof fetch = (input, init) => {
  const method = (init?.method ?? 'GET').toUpperCase();
  const isRead = method === 'GET' || method === 'HEAD';
  return fetch(isRead && typeof input === 'string' ? hideRetired(input) : input, init);
};

// Public client (RSC, anon read-only via RLS).
// Missing env produces a client that errors on first query — that's fine for builds.
export const supabase: SupabaseClient = createClient(
  url || 'http://placeholder.supabase.co',
  anonKey || 'placeholder',
  { auth: { persistSession: false }, global: { fetch: publicFetch } },
);

// Admin client — service role, server-only. Used by import script.
export function supabaseAdmin(): SupabaseClient {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url) throw new Error('NEXT_PUBLIC_SUPABASE_URL not set');
  if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY not set');
  return createClient(url, key, { auth: { persistSession: false } });
}

export type Article = {
  id: number;
  slug: string;
  title: string;
  content_mdx: string | null;
  excerpt: string | null;
  category: string | null;
  tags: string[];
  featured_image: string | null;
  type: 'post' | 'page';
  path: string;            // canonical URL path, e.g. "/ai-verktyg/chatgpt"
  parent_slug: string | null;
  affiliate_url: string | null;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  /** Last content update — drives "Senast uppdaterad" + JSON-LD dateModified.
   *  Optional so pre-migration fetches still type-check. */
  updated_at?: string | null;
  /** Senaste ändring av title/content_mdx (migration 0021). Optional så att
   *  läsningar före migrationen typkontrollerar — läs via contentModifiedIso(). */
  content_updated_at?: string | null;
  /** FK to authors.slug — populated after migration 0008_authors.sql.
   *  Optional in TypeScript so pre-migration fetches still type-check. */
  author_slug?: string | null;
  /** jsonb [{ question, answer }] — populated after migration
   *  0009_faq.sql + scripts/generate-faqs.ts. */
  faq?: { question: string; answer: string }[] | null;
};

export type Category = {
  slug: string;
  name: string;
  description: string | null;
};
