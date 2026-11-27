import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

async function main() {
  const { data, error } = await db
    .from('articles')
    .select('slug,title,excerpt,content_mdx')
    .eq('slug', 'neuralink-far-fda-godkannande-pivotal-studie')
    .single();
  if (error) { console.error(error); process.exit(1); }
  console.log('TITLE:', data.title);
  console.log('EXCERPT:', data.excerpt);
  console.log('---');
  console.log(data.content_mdx);
}
main();
