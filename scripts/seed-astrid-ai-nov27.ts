import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const content_mdx = `<h2>Vår analys av Astrid</h2>
<p>Astrid är den enda av de svenska bokföringsprogrammen som byggts med AI som utgångspunkt snarare än som en funktion tillagd i efterhand. Programmet läser kvitton och banktransaktioner, föreslår både konto och momskod, och markerar själv vilka förslag det är säkert på — du godkänner i klump i stället för att granska rad för rad.</p>
<p>Astrid drivs av Jupiter Technologies AB i Stockholm. Bolaget är registrerat mot penningtvätt hos Länsstyrelsen i Stockholms län och bokföringen lagras i Sverige. Det är det nyaste namnet i kategorin, vilket märks både i hur modern produkten känns och i att den har färre integrationer och färre redovisningskonsulter som redan kan systemet jämfört med Fortnox.</p>

<h2>Funktioner som spelar roll</h2>
<ul>
  <li>Föreslår konto <strong>och</strong> momskod per transaktion, inte bara konto</li>
  <li>Markerar osäkra förslag i stället för att gissa — säkra förslag godkänns upp till 100 i taget</li>
  <li>SIE4-export och -import ingår i alla planer, även gratisnivån</li>
  <li>Automatisk bankkoppling via BankID mot cirka 95 svenska banker</li>
  <li>Kvitton fotograferas i appen, laddas upp på webben eller vidarebefordras till en egen kvittoadress</li>
  <li>Fakturering med OCR-nummer, bankgiro och kreditnotor ingår i alla planer</li>
  <li>Moms och arbetsgivardeklaration kan skickas som utkast till Skatteverket och signeras med BankID (Go och Klart)</li>
  <li>Stripe, Shopify, Klarna och Zettle kan kopplas in utan extra kostnad i Go</li>
</ul>

<h2>Användningsområden</h2>
<ul>
  <li>Bokföring för enskild firma och aktiebolag</li>
  <li>Konsultbolag och frilansare med enskild firma</li>
  <li>Webshoppar och e-handel (Stripe/Shopify/Klarna-koppling)</li>
  <li>Fakturering med automatisk betalningsmatchning</li>
  <li>Momsredovisning och arbetsgivardeklaration</li>
</ul>

<h2>Styrkor</h2>
<ul>
  <li>Föreslår momskod, inte bara konto — ett steg längre än de etablerade programmen</li>
  <li>Säger ifrån när den är osäker i stället för att bokföra fel i tysthet</li>
  <li>SIE4-export ingår redan i gratisnivån — du kan alltid ta med dig datan och byta</li>
  <li>Fakturering och sju års kvittoarkiv ingår i varje plan, även Bas</li>
</ul>

<h2>Svagheter</h2>
<ul>
  <li>Ny aktör — färre integrationer och färre redovisningskonsulter som redan kan systemet</li>
  <li>Gratisnivån tar slut snabbt för ett bolag med regelbunden aktivitet (50 verifikationer i månaden)</li>
  <li>Ingen numerisk konfidensgrad per förslag, bara "säker" eller inte — mindre transparent än det kan låta</li>
  <li>Go kräver kortuppgifter redan för den sju dagar långa provperioden</li>
</ul>

<h2>Vem passar Astrid för?</h2>
<p>Enskild firma och mindre aktiebolag som vill ha ett modernt gränssnitt och är bekväma med att vara först ut med en ny leverantör. Har bolaget redan en redovisningskonsult som jobbar i Fortnox är bytet ett större steg — Astrid går att bjuda in konsulten till, men färre konsulter känner systemet sedan tidigare.</p>

<h2>Prismodell</h2>
<p>Astrid Bas är gratis upp till 50 verifikationer i månaden, utan bindningstid — du bokför själv och laddar upp bankfilen manuellt.</p>
<p>Astrid Go kostar 89 kr/mån exklusive moms vid betalning för ett helt år (1 068 kr första året vid start före 31 januari, annars 1 990 kr/år), eller 249 kr/mån vid kvartalsbetalning. Go ger obegränsat antal verifikationer, automatisk bankkoppling och kvittoläsning.</p>
<p>Astrid Klart är bolagets egen redovisningsbyråtjänst snarare än en programvarunivå — en människa godkänner varje verifikation. Från 999 kr/mån exklusive moms första året vid kontakt före 31 januari, därefter 1 490 kr/mån, med bokslut och årsredovisning inkluderat efter sex betalda månader.</p>

<h2>Slutsats</h2>
<p>Astrid är det mest AI-nära alternativet i kategorin och det enda som föreslår momskod och flaggar sin egen osäkerhet. Det gör det till ett av de mer intressanta korten att hålla koll på, men avsaknaden av ett etablerat konsultnätverk gör att de som redan har en byrå i Fortnox har mindre att vinna på att byta just nu.</p>`;

const faq = [
  {
    question: 'Hur mycket kostar Astrid?',
    answer: 'Astrid Bas är gratis upp till 50 verifikationer i månaden. Astrid Go kostar 89 kr/mån exklusive moms vid årsbetalning eller 249 kr/mån vid kvartalsbetalning, med obegränsat antal verifikationer. Astrid Klart, bolagets egen redovisningsbyråtjänst, kostar från 999 kr/mån exklusive moms första året, därefter 1 490 kr/mån.',
  },
  {
    question: 'Vad är skillnaden mellan Astrid Bas och Go?',
    answer: 'I Bas bokför du själv och laddar upp bankfilen manuellt, med en gräns på 50 verifikationer i månaden. Go lägger till automatisk bankkoppling via BankID, kvittoläsning, förslag på konto och moms, och möjlighet att skicka moms och arbetsgivardeklaration som utkast till Skatteverket.',
  },
  {
    question: 'Vad är Astrid Klart?',
    answer: 'Klart är inte en programvarunivå utan Astrids egen redovisningsbyråtjänst — en människa på Astrid godkänner varje verifikation, och bokslut samt årsredovisning ingår efter sex betalda månader. Det är ett alternativ till att anlita en extern byrå, inte ett program du sköter själv.',
  },
  {
    question: 'Kan jag exportera min bokföring om jag vill byta program?',
    answer: 'Ja, SIE4-export ingår i alla planer, även den gratis Bas-nivån. Astrid kan också importera SIE4-filer, vilket gör det möjligt att flytta historisk bokföring in från ett annat program.',
  },
  {
    question: 'Behöver jag ändå en redovisningskonsult med Astrid?',
    answer: 'Det går att bjuda in sin befintliga redovisningskonsult till Go eller Bas med rollbaserad åtkomst. Eftersom Astrid är en ny aktör känner dock färre konsulter systemet sedan tidigare jämfört med Fortnox, vilket är värt att kolla med sin konsult innan man byter.',
  },
];

async function main() {
  const { error } = await db.from('articles').insert({
    slug: 'astrid-ai',
    title: 'Astrid AI — svensk bokföring med momskod-förslag och konfidensmärkning',
    excerpt: 'Astrid är den enda svenska bokföringsappen byggd med AI som utgångspunkt — föreslår konto och momskod, och säger ifrån när den är osäker.',
    content_mdx,
    category: null,
    tags: [],
    featured_image: 'https://dhsilzbxbimobgcnlilj.supabase.co/storage/v1/object/public/featured-images/logos/astrid-ai.png',
    og_image: 'https://dhsilzbxbimobgcnlilj.supabase.co/storage/v1/object/public/featured-images/og/astrid-ai.png',
    type: 'page',
    path: '/ai-verktyg/astrid-ai',
    parent_slug: 'ai-verktyg-ekonomi',
    affiliate_url: null,
    author_slug: 'nicklas-hallberg',
    faq,
    companies: [],
    featured_in_news: false,
    seo_title: 'Astrid AI — recension, pris och funktioner 2026',
    seo_description: 'Astrid är den enda svenska bokföringsappen byggd med AI som utgångspunkt. Vi går igenom pris, funktioner och vem den passar för.',
    published_at: null,
  });
  if (error) { console.error(error); process.exit(1); }
  console.log('OK: astrid-ai skapad som utkast');
}
main();
