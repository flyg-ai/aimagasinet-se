/**
 * Publicerar Volvo-robotar och key-man-risk (sätter published_at = nu).
 *
 *   npx tsx -r dotenv/config scripts/publish-batch-6-7-nov26.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const SLUGS = [
  'volvo-tranar-humanoida-robotar-fabriksjobb-samtidigt-2500-forsvinner',
  'vd-beroendet-i-ai-jattarna-key-man-risk',
];

async function main() {
  const now = new Date().toISOString();
  for (const slug of SLUGS) {
    const { error } = await db.from('articles').update({ published_at: now }).eq('slug', slug);
    if (error) { console.error(slug, error); process.exit(1); }
    console.log('OK: published', slug);
  }
}
main();
