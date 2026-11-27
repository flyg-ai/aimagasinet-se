import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

async function main() {
  const { data, error } = await db
    .from('articles')
    .select('slug,title,author_slug')
    .in('slug', ['ai-musik-tar-over-spotify-har-ar-fem-latar-som-redan-toppar-listorna', 'topp-50-ai-latar-pa-spotify-2026']);
  if (error) { console.error(error); process.exit(1); }
  console.log(JSON.stringify(data, null, 2));
}
main();
