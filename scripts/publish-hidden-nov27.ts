import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const SLUGS = [
  'neuralink-far-fda-godkannande-pivotal-studie',
  'kinesiska-ai-labb-tappar-fart-chipexport-begransningar',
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
