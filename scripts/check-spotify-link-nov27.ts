import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

async function main() {
  const { data, error } = await db
    .from('articles')
    .select('slug,title,content_mdx,path')
    .in('slug', ['ai-musik-tar-over-spotify-har-ar-fem-latar-som-redan-toppar-listorna', 'topp-50-ai-latar-pa-spotify-2026']);
  if (error) { console.error(error); process.exit(1); }
  for (const row of data ?? []) {
    console.log('=== ', row.slug, row.path, '===');
    const matches = [...row.content_mdx.matchAll(/https?:\/\/open\.spotify\.com\/[^\s"'<]+/g)];
    if (matches.length) {
      for (const m of matches) console.log('  SPOTIFY URL:', m[0]);
    } else {
      console.log('  (no open.spotify.com link found in content_mdx)');
    }
  }
}
main();
