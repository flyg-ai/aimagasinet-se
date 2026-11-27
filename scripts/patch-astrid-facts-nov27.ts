import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const SLUG = 'basta-bokforingsprogram-med-ai-2026';

const replacements: [string, string][] = [
  [
    '<p class="bok-meta"><strong>Gratis upp till 50 transaktioner</strong> · sedan 599 kr/mån · bäst för låg aktivitet</p>',
    '<p class="bok-meta"><strong>Gratis upp till 50 transaktioner</strong> · sedan 89 kr/mån · bäst för låg aktivitet</p>',
  ],
  [
    'och den anger en <strong>konfidensgrad</strong> för varje förslag — du ser vilka poster systemet är osäkert på i stället för att behöva granska allt lika noga.',
    'och den <strong>markerar vilka förslag den är säker på</strong> — säkra poster kan du godkänna i klump, medan osäkra flaggas för granskning i stället för att gissas igenom.',
  ],
  [
    '<p class="price">Bas gratis · Go 599 kr · Pro 999 kr per månad exklusive moms</p>',
    '<p class="price">Bas gratis · Go 89 kr/mån vid årsbetalning (249 kr/mån kvartalsvis) · Klart (redovisningsbyrå) från 999 kr/mån, allt exklusive moms</p>',
  ],
  [
    '<p class="price">Bas gratis · Go 89 kr/mån vid årsbetalning (249 kr/mån kvartalsvis) · Klart (redovisningsbyrå) från 999 kr/mån, allt exklusive moms</p>\n</div>',
    '<p class="price">Bas gratis · Go 89 kr/mån vid årsbetalning (249 kr/mån kvartalsvis) · Klart (redovisningsbyrå) från 999 kr/mån, allt exklusive moms</p>\n</div>\n\n<p><a href="/ai-verktyg/astrid-ai">Astrid</a></p>',
  ],
];

async function main() {
  const { data, error } = await db.from('articles').select('content_mdx').eq('slug', SLUG).single();
  if (error) { console.error(error); process.exit(1); }
  let md = data!.content_mdx as string;

  for (const [from, to] of replacements) {
    if (!md.includes(from)) { console.error('MISSING MATCH for:', from.slice(0, 80)); process.exit(1); }
    md = md.replace(from, to);
  }

  const { error: updErr } = await db.from('articles').update({ content_mdx: md }).eq('slug', SLUG);
  if (updErr) { console.error(updErr); process.exit(1); }
  console.log('OK: Astrid-fakta korrigerade och länk till /ai-verktyg/astrid-ai tillagd i listan');
}
main();
