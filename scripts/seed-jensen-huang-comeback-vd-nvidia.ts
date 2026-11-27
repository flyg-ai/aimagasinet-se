/**
 * Nyhetsartikel: Jensen Huang återinsatt som vd för Nvidia (23 november 2026),
 * bara dagar efter att styrelsens ordförande sagt att han inte skulle komma
 * tillbaka. Uppföljare till vår tidigare artikel om VD-bytet (20 nov).
 * Content-only-stil utan FAQ, fakta invävda i löptexten (se
 * feedback_no_faq_in_news_posts). published_at=null — väntar på
 * granskning + bild.
 *
 *   npx tsx -r dotenv/config scripts/seed-jensen-huang-comeback-vd-nvidia.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const title = 'Jensen Huang återinsatt som vd för Nvidia — bara dagar efter avhoppet';
const excerpt =
  'Nvidias styrelse meddelade den 23 november 2026 att Jensen Huang är tillbaka som vd, mindre än två veckor efter att han avgick till följd av en otrohetsaffär kopplad till misstänkt kinesiskt spioneri. Aktien steg nästan 30 procent på beskedet. Vi går igenom vändningen — och vad den säger om hur ovärderlig en enskild grundare kan bli för ett bolag.';

const content_mdx = `<p>Nvidias styrelse meddelade den 23 november 2026 att <strong>Jensen Huang är tillbaka som vd, koncernchef och styrelseledamot</strong> — med omedelbar verkan. Beskedet kommer mindre än två veckor efter att han <a href="/nvidia-utan-jensen-huang-ai-hardvarumarknaden-kina/">avgick i spåren av en otrohetsskandal</a> kopplad till misstänkt kinesiskt spioneri, och bara sex dagar efter att styrelsens ordförande Harvey Jones offentligt sagt att bolaget inte hade för avsikt att ta tillbaka honom. Marknaden reagerade omedelbart: aktien steg närmare 30 procent när handeln öppnade.</p>

<h2>Vad som faktiskt hänt mellan avhoppet och comebacken</h2>
<p>Bakgrunden är densamma som vi gick igenom för bara ett par dagar sedan: Huang avgick efter uppgifter om flera otrohetsaffärer, där en av dem — med Alice Huang, vd för Megaspeed International — enligt amerikansk underrättelsetjänst misstänks ha varit en del av en kinesisk spionoperation. CFO Colette Kress tog över som tillförordnad vd medan styrelsen inledde en process för att hitta en permanent efterträdare.</p>
<p>Enligt Nvidias eget pressmeddelande, inlämnat till SEC som en 8-K-anmälan, hölls därefter flera samtal mellan styrelsen och Huang. Styrelsen landade i att han "varit tillräckligt öppen och uppriktig" och fortfarande har förmågan att leda bolaget, och beslutet att ta tillbaka honom fattades enhälligt. Innan beskedet gick ut rådfrågade styrelsen enligt flera källor höga företrädare i Vita huset, och bedömer själva att återkomsten inte utgör någon risk för USA:s nationella säkerhet — en process som i sig säger något om hur sammanflätad Nvidias ledarskapsfråga blivit med amerikansk handels- och säkerhetspolitik gentemot Kina.</p>
<p>Donald Trump, som enligt flera amerikanska medier själv förordat att Huang skulle få komma tillbaka och talat med honom kvällen innan beskedet, kommenterade på Truth Social att styrelsen "fattat det rätta och korrekta beslutet". Kress fortsätter som CFO och får enligt pressmeddelandet särskilt erkännande för sin insats som tillförordnad vd, medan Jones kvarstår som styrelseordförande.</p>

<h2>En ovanligt snabb helomvändning</h2>
<p>Det som gör den här vändningen ovanlig är inte att en avgången vd någon gång återvänder — det händer, om än sällan, i amerikanskt näringsliv — utan hur kort tid det tog och hur tydligt styrelsen dementerat möjligheten bara dagar innan. Att ordförande Harvey Jones gick ut och sa att en återkomst inte var aktuell, för att sedan vara med och rösta enhälligt för exakt det mindre än en vecka senare, tyder på att något förändrades snabbt i bakgrunden — sannolikt kombinationen av aktiekursens fall, bristen på en trovärdig permanent kandidat och, om uppgifterna om Vita husets inblandning stämmer, politiskt tryck kring Nvidias roll i AI-racet mot Kina.</p>
<p>Claes Hemberg, energiekonom på Nibe, beskriver återkomsten som historisk och säger att han aldrig sett en vd som "gjort bort sig så mycket" komma tillbaka på det här sättet. Hans poäng är att Huang i praktiken blivit en del av AI-branschens infrastruktur snarare än en utbytbar chef — att branschens utvecklingstakt, och USA:s konkurrensläge mot Kina inom AI-chip, enligt honom hade sett annorlunda ut utan honom vid rodret. Samtidigt pekar Hemberg på att det är "en stukad gudfader" som återvänder: Huang är efter de senaste veckornas mediebevakning förknippad med mer än skinnjackan och de framgångsrika produktlanseringarna, och det personliga förtroendekapitalet har tagit en rejäl törn oavsett hur snabbt aktiekursen återhämtar sig.</p>

<h2>Vad det betyder framöver</h2>
<p>Kortsiktigt är marknadens dom redan avkunnad genom kursrörelsen: investerare verkar se Huangs återkomst som viktigare för Nvidias värdering än den osäkerhet skandalen och vd-bytet skapat. Mer intressant på lite längre sikt är vad episoden visar om bolagsstyrning i techjättar som byggts kring en enda, mytomspunnen grundare. Nvidia försökte göra precis det en styrelse är satt att göra — agera på en allvarlig förtroendekris och säkra kontinuitet via en intern efterträdare — men fick inom två veckor backa helt, vilket antyder att den operativa och politiska kostnaden av att vara utan Huang bedömdes som större än kostnaden av att offentligt göra en helomvändning. Det är en svår position för en styrelse att hamna i, och det väcker frågan om liknande bolag med en lika dominant grundarfigur har en reell plan B om den personen någon gång verkligen inte kan återvända.</p>
<p>Det är också värt att hålla ögonen på om den <a href="/nvidia-utan-jensen-huang-ai-hardvarumarknaden-kina/">inbromsning av Kina-exporten vi skrev om tidigare</a> nu reverseras i samma takt som ledarskapsfrågan löstes, eller om den bedömningen stod på egna ben oavsett vem som satt i vd-stolen. Vi följer upp när det blir tydligare.</p>

<h2>Källor</h2>
<p>Nvidias pressmeddelande och 8-K-anmälan till SEC (23 november 2026), samt rapportering från Axios, ABC News, Variety, CIO och Aftonbladet.</p>`;

async function main() {
  const row = {
    slug: 'jensen-huang-aterinsatt-som-vd-nvidia',
    title,
    excerpt,
    content_mdx,
    faq: null,
    category: 'foretag-aktorer',
    tags: ['Nvidia', 'Jensen Huang', 'AI-chip', 'Kina', 'bolagsstyrning'],
    featured_image: null,
    type: 'post',
    path: '/jensen-huang-aterinsatt-som-vd-nvidia',
    parent_slug: null,
    affiliate_url: null,
    published_at: null,
    seo_title: 'Jensen Huang återinsatt som Nvidia-vd',
    seo_description: excerpt,
    author_slug: 'nicklas-hallberg',
  };
  const { data: existing } = await db.from('articles').select('slug').eq('path', row.path).maybeSingle();
  const { error } = existing
    ? await db.from('articles').update(row).eq('path', row.path)
    : await db.from('articles').insert(row);
  if (error) { console.error(error); process.exit(1); }
  console.log(`OK: artikel ${existing ? 'uppdaterad' : 'skapad'}, published_at=null — väntar på granskning + bild.`);
}
main();
