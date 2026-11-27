import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

async function main() {
  const { data, error } = await db
    .from('articles')
    .select('content_mdx')
    .eq('slug', 'basta-bokforingsprogram-med-ai-2026')
    .single();
  if (error) { console.error(error); process.exit(1); }
  const md = data!.content_mdx as string;
  const hrefRegex = /<a href="([^"]+)">([^<]*)<\/a>/g;
  let m;
  while ((m = hrefRegex.exec(md))) {
    console.log(m[2], '->', m[1]);
  }
}
main();
