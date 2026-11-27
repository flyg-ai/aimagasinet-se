import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

async function main() {
  const { error } = await db
    .from('articles')
    .update({ author_slug: 'sara-nilsson' })
    .eq('slug', 'tidal-forbjuder-ai-musik-rensar-27-miljoner-latar');
  if (error) { console.error(error); process.exit(1); }
  console.log('OK: author_slug satt till sara-nilsson');
}
main();
