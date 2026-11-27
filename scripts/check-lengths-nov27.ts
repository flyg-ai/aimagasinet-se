import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

async function main() {
  const { data, error } = await db
    .from('articles')
    .select('slug,content_mdx')
    .in('slug', ['basta-bokforingsprogram-med-ai-2026', 'ai-text-verktyg']);
  if (error) { console.error(error); process.exit(1); }
  for (const row of data!) {
    console.log(row.slug, '->', (row.content_mdx || '').length, 'chars');
  }
}
main();
