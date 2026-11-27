import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const excerpt = 'AI-Magasinet är en svensk AI-portal med nyheter, guider, tester och recensioner — för dig som vill hålla koll på AI-utvecklingen och hitta rätt verktyg.';

async function main() {
  const { error } = await db.from('articles').update({ excerpt }).eq('slug', 'om-oss');
  if (error) { console.error(error); process.exit(1); }
  console.log('OK: om-oss excerpt uppdaterad');
}
main();
