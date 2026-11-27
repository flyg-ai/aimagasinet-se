import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

async function main() {
  const { data, error } = await db
    .from('articles')
    .select('slug,title,content_mdx')
    .ilike('content_mdx', '%spotify%');
  if (error) { console.error(error); process.exit(1); }
  for (const row of data ?? []) {
    const idx = row.content_mdx.toLowerCase().indexOf('spotify');
    console.log(row.slug, '|', row.title, '|', row.content_mdx.slice(Math.max(0, idx - 80), idx + 150));
    console.log('---');
  }
  console.log('Total matches:', data?.length ?? 0);
}
main();
