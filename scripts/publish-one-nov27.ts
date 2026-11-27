import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const slug = process.argv[2];
if (!slug) { console.error('usage: publish-one-nov27.ts <slug>'); process.exit(1); }

async function main() {
  const { error } = await db.from('articles').update({ published_at: new Date().toISOString() }).eq('slug', slug);
  if (error) { console.error(error); process.exit(1); }
  console.log('OK: published', slug);
}
main();
