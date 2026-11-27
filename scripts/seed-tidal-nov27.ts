import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const p = (t: string) => `<p>${t}</p>`;
const h2 = (t: string) => `<h2>${t}</h2>`;

const row = {
  slug: 'tidal-forbjuder-ai-musik-rensar-27-miljoner-latar',
  title: 'Tidal förbjuder AI-musik — rensar bort 27 miljoner låtar till årsskiftet',
  excerpt: 'Tidal blir den första stora streamingtjänsten att helt förbjuda AI-genererad musik. 43 procent av all nyinskickad musik senaste tre månaderna har varit helt AI-genererad.',
  category: 'samhalle-paverkan',
  tags: ['tidal', 'ai-musik', 'streaming', 'suno'],
  seo_title: 'Tidal förbjuder AI-musik helt',
  content_mdx: [
    p('Tidal blir den första stora streamingtjänsten att helt förbjuda AI-genererad musik. Förbudet träder i kraft från den 9 december, och bolaget har som mål att ha rensat bort alla 27 miljoner AI-genererade låtar ur katalogen vid årsskiftet.'),
    h2('Omfattningen är större än väntat'),
    p('Enligt Tidal har hela 43 procent av all musik som skickats in till tjänsten de senaste tre månaderna varit helt AI-genererad, till stor del producerad med AI-musikappen Suno. Det är en siffra som säger något om hur snabbt AI-genererad musik svämmat över plattformarna — även om Tidal samtidigt uppger att i princip ingen lyssnat på det materialet. Tidal har inte offentliggjort hur stor andel av den totala, redan existerande katalogen som utgörs av AI-musik, bara hur stor andel av de senaste månadernas nya inskick.'),
    p('Undantaget är musik där AI används som ett verktyg i en mänsklig kreativ process — det är specifikt helt AI-genererade låtar, snarare än AI-assisterad musik, som förbjuds.'),
    h2('Varför Tidal agerar nu'),
    p('I ett blogginlägg skriver Tidal att man vill undvika att plattformen "drunknar i låtar som ingen har efterfrågat". Bakom resonemanget finns också en oro för att AI används för att efterlikna riktiga artister, vilket urholkar både lyssnarnas förtroende och de faktiska artisternas möjlighet att synas i mängden av maskingenererat innehåll.'),
    h2('Tidal går längre än konkurrenterna'),
    p('Varken Spotify eller Apple Music har infört motsvarande förbud. Båda har istället valt att märka upp AI-genererat innehåll snarare än att ta bort det helt, vilket gör Tidals linje betydligt mer aggressiv än de två största konkurrenternas. Det är ett tydligt ställningstagande i en bransch där AI-musikens snabba tillväxt redan väckt kritik från bland annat svenska musikpedagoger och lett till krav från den amerikanska skivbranschen på obligatorisk AI-märkning.'),
    p('Hur Tidal rent tekniskt avgör vad som räknas som "helt AI-genererat" jämfört med AI-assisterad musik har bolaget ännu inte redogjort för i detalj. Men genom att vara först ut med ett fullständigt förbud sätter Tidal press på resten av branschen att ta ställning till samma fråga, snarare än att fortsätta skjuta den framför sig genom enbart märkning.'),
  ].join('\n'),
  faq: null, featured_image: null, og_image: null,
  type: 'post', path: '/tidal-forbjuder-ai-musik-rensar-27-miljoner-latar', parent_slug: null, affiliate_url: null,
  published_at: null, author_slug: 'redaktionen',
};

async function main() {
  const { data: existing } = await db.from('articles').select('slug').eq('path', row.path).maybeSingle();
  const payload = { ...row, seo_description: row.excerpt };
  const { error } = existing
    ? await db.from('articles').update(payload).eq('path', row.path)
    : await db.from('articles').insert(payload);
  if (error) { console.error(error); process.exit(1); }
  console.log('OK:', row.slug, existing ? '(updated)' : '(created)');
}
main();
