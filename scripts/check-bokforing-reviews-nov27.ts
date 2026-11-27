import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

async function main() {
  const names = ['fortnox', 'spiris', 'astrid', 'bokio', 'speedledger', 'wint'];
  const { data, error } = await db
    .from('articles')
    .select('slug,title,path,type,published_at')
    .or(names.map(n => `slug.ilike.%${n}%`).join(','));
  if (error) { console.error(error); process.exit(1); }
  console.log(JSON.stringify(data, null, 2));
}
main();
