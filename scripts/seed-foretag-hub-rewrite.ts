/**
 * Omskrivning av /ai-verktyg/foretag — från ren navigeringshubb (kategorigrid
 * + yrkesgrid + kort redaktionell text) till en komplett guide. Kategorigriden
 * togs bort (dubblerade huvudhubben /ai-verktyg/ 1:1, se komponentändringen i
 * ForetagHubTemplate.tsx). Strukturen bygger på konkurrentanalys av
 * foretagande.se, unite.ai/sv, Almi och Tillväxtverket — se konversationen
 * 2026-11-23. Content-only-uppdatering: rör inte published_at, featured_image
 * eller path (sidan är redan live och ska förbli det).
 *
 *   npx tsx -r dotenv/config scripts/seed-foretag-hub-rewrite.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const title = 'AI för företag 2026 — verktyg, startpaket, statistik och GDPR';
const excerpt =
  'Komplett guide till AI för svenska företag: verktyg efter användningsområde, tre färdiga startpaket beroende på vilken typ av företag du driver, vad SCB:s siffror faktiskt visar om AI-användningen — och vad du behöver ha koll på kring GDPR och EU:s AI-förordning.';

const content_mdx = `<h2>Snabbval</h2>
<p>Om du bara ska testa ett par saker: <strong><a href="/ai-verktyg/ai-assistenter/">ChatGPT eller Claude</a></strong> för text, research och vardagsarbete — de flesta företag landar här först. För mötesanteckningar och sammanfattningar är <strong><a href="/ai-verktyg/motesverktyg/">ett AI-mötesverktyg</a></strong> ofta den snabbaste tidsvinsten. Och om ni redan jobbar i Microsoft- eller Google-ekosystemet lönar det sig oftast att börja med det inbyggda AI-lagret (Copilot respektive Gemini i Workspace) innan ni lägger till ett fristående verktyg ovanpå.</p>

<h2>AI-verktyg efter användningsområde</h2>
<p>Istället för att lista om samma 300 verktyg här har vi samlat dem i egna, djupare guider per område. Så här ser landskapet ut 2026:</p>
<ul>
<li><strong><a href="/ai-verktyg/ekonomi/">Ekonomi & bokföring</a></strong> — Fortnox och Visma har båda byggt in AI för kontering och avvikelsedetektering, och fristående verktyg som Vic.ai matchar fakturor mot avtal automatiskt.</li>
<li><strong><a href="/ai-verktyg/marknadsforing/">Marknadsföring</a></strong> — Jasper, Copy.ai och Googles Gemini i Workspace används mest för att ta bort det tomma dokumentet, inte för att ersätta en redaktör.</li>
<li><strong><a href="/ai-verktyg/juridik/">Juridik & avtal</a></strong> — Harvey AI och Luminance granskar avtal och flaggar avvikelser mot standardvillkor; sparar timmar på rutingranskning, ersätter inte juridisk bedömning.</li>
<li><strong><a href="/ai-verktyg/kundservice/">Kundservice</a></strong> — Intercom, Zendesk och Freshdesk har AI-lager som föreslår svar och kategoriserar ärenden, men kräver ordentligt förarbete för att fungera bra från dag ett.</li>
<li><strong><a href="/ai-verktyg/rekrytering/">Rekrytering & HR</a></strong> — Teamtailor, Paradox och Lexi hanterar annonser, CV-screening och intervjubokning. Kräver aktiv granskning av urvalslogiken — AI-screening har dokumenterade bias-problem.</li>
<li><strong><a href="/ai-verktyg/crm/">CRM</a></strong> — lead scoring, prognoser och automatiserad uppföljning inbyggt i de flesta större CRM-plattformar numera.</li>
<li><strong><a href="/ai-verktyg/projektledning/">Projektledning</a></strong> — automatiserad planering och uppgiftsfördelning, bra för team som redan har en strukturerad process att bygga på.</li>
<li><strong><a href="/ai-verktyg/sociala-medier/">Sociala medier</a></strong> — schemaläggning, innehållsförslag och analys i ett och samma flöde.</li>
</ul>

<h2>Tre startpaket beroende på typ av företag</h2>
<p>Det finns ingen universallösning, men ett rimligt sätt att komma igång beroende på var ni står idag:</p>
<h3>Enmansföretagaren</h3>
<p>Börja med en AI-assistent för text och research (ChatGPT eller Claude), ett AI-mötesverktyg om ni har många kundsamtal, och bokföringsprogrammets inbyggda AI-funktioner istället för ett separat ekonomiverktyg. Håll kostnaden under 500 kr/mån tills ni ser faktisk tidsvinst.</p>
<h3>Tjänsteföretaget med några anställda</h3>
<p>Lägg till ett CRM med AI-lager och ett kundservice-verktyg om ni har volym i supporten. Det är här avkastningen på rekrytering/HR-verktyg också börjar synas, eftersom manuell CV-screening skalar dåligt redan vid ett par samtidiga rekryteringar.</p>
<h3>E-handlaren</h3>
<p>Prioritera marknadsföring (annonstexter, produktbeskrivningar) och kundservice (chatbot för vanliga frågor om leverans och retur) — det är där e-handlare typiskt ser snabbast effekt. Bildverktyg för produktbilder är ofta den tredje prioriteringen.</p>

<h2>Vad säger statistiken om AI i svenska företag?</h2>
<p>Enligt SCB:s novemberrapport 2026 (undersökningen "It-användning i företag") använder nu <strong>49 procent</strong> av företag med minst tio anställda någon form av AI-teknik — upp från 35 procent året innan. Ökningen beror delvis på att SCB samtidigt utökade undersökningen till fler branscher, så siffrorna är inte helt rakt jämförbara år för år, men riktningen är entydig: svenska företag ligger enligt SCB i framkant inom EU på AI-användning.</p>
<p>Samtidigt visar en rapport från PA Consulting Group, publicerad via Tillväxtverket 2025, en mer nyanserad bild specifikt för små och medelstora företag: författarna pekar på ett glapp i konsultmarknaden och på att många mindre bolag saknar kunskap och kompetens snarare än vilja. Slutsatsen är att det behövs långsiktigt stöd, inte enstaka projektinsatser — och en efterfrågan på just praktiska exempel, vilket är precis det den här guiden försöker bidra med.</p>

<h2>Vanliga misstag vid implementering</h2>
<p>De flesta misslyckanden med AI-verktyg i företag handlar inte om att verktygen är dåliga — det handlar om att förväntningarna inte stämt:</p>
<ul>
<li><strong>Man köper verktyget innan man definierat problemet.</strong> "Vi borde testa AI" är inte ett tillräckligt skäl att teckna ett årsabonnemang. Identifiera en specifik uppgift som tar för lång tid eller görs för inkonsekvent — utvärdera sedan om AI faktiskt löser den.</li>
<li><strong>Ingen äger implementeringen.</strong> AI-verktyg kräver onboarding, anpassning och löpande kvalitetsgranskning. Utan en ansvarig person internt hamnar verktyget i limbo.</li>
<li><strong>Man delar känslig information i öppna AI-tjänster.</strong> Kunddata, avtal och personuppgifter hör inte hemma i ett gratis chattverktyg utan tydligt dataavtal — se avsnittet om GDPR nedan.</li>
<li><strong>Man litar på output utan att kontrollera den.</strong> AI-verktyg gissar ibland fel med stor säkerhet. Det som tar en jurist eller ekonom minuter att dubbelkolla kan annars kosta mycket mer att rätta till i efterhand.</li>
</ul>

<h2>AI, GDPR och EU:s AI-förordning för svenska företag</h2>
<p>Innan ni rullar ut ett AI-verktyg brett i organisationen är det värt att ha koll på två saker: vilken data verktyget faktiskt får tillgång till, och vilka krav EU:s AI-förordning (AI Act) ställer beroende på vad verktyget används till. Det korta svaret är att de flesta vanliga kontorsanvändningar (textutkast, sammanfattningar, kundservice-chattbotar) hamnar i lägre riskkategorier med begränsade krav, medan AI som används för till exempel rekryteringsbeslut eller kreditbedömning klassas som högrisk och ställer betydligt hårdare krav på dokumentation och mänsklig kontroll. Vi har en fullständig genomgång i <a href="/ai-gdpr-sverige-2026/">vår guide om AI och GDPR för svenska företag</a> — läs den innan ni skriver en intern policy för AI-användning.</p>

<h2>Gratis vs betalt — hur långt kommer man utan att betala?</h2>
<p>Gratisplaner av ChatGPT, Claude och Gemini räcker gott för att komma igång och testa om AI faktiskt löser er uppgift. Begränsningarna märks först vid volym (antal meddelanden, filuppladdningar) och vid behov av integrationer mot era egna system — då krävs oftast en betald affärsplan. Vår rekommendation: testa gratis tills ni har identifierat ett konkret användningsfall som fungerar, uppgradera sedan för just det fallet istället för att köpa en bred enterprise-licens på förhand.</p>

<h2>Hitta rätt AI efter yrkesroll</h2>
<p>Om ni hellre vill utgå från en specifik yrkesroll än ett användningsområde hittar ni sökbara genvägar längre ner på sidan — från lärare och jurister till säljare och utvecklare.</p>

<h2>Vanliga frågor</h2>

<h2>Källor</h2>
<p>SCB:s undersökning "It-användning i företag" (novemberrapport 2026) och SCB:s pressmeddelanden om AI-användning i svenska företag, PA Consulting Groups rapport om svenska små och medelstora företags AI-kompetens (förmedlad via Tillväxtverket, 2025), samt egen research och tester av ovan nämnda verktyg.</p>`;

const faq = [
  {
    question: 'Vilket AI-verktyg är bäst för ett litet företag?',
    answer: 'Det beror på vad ni ska lösa, men de flesta mindre företag landar bra i att börja med en AI-assistent för text och research (ChatGPT eller Claude) innan de lägger till branschspecifika verktyg. Se avsnittet om startpaket ovan för förslag utifrån er företagstyp.',
  },
  {
    question: 'Hur många svenska företag använder AI 2026?',
    answer: 'Enligt SCB:s novemberrapport 2026 använder 49 procent av företag med minst tio anställda någon form av AI-teknik, upp från 35 procent föregående år. En del av ökningen beror på att SCB samtidigt breddade undersökningen till fler branscher.',
  },
  {
    question: 'Är det säkert att mata in företagsdata i ChatGPT eller Claude?',
    answer: 'Betalda affärsplaner (till exempel ChatGPT Business/Enterprise och Claude for Business) ger bättre kontroll och utesluter normalt att er data används för träning. För känslig information som personuppgifter, avtal eller kunddata bör ni ändå ha en tydlig intern policy — se vår guide om AI och GDPR.',
  },
  {
    question: 'Räcker gratisversionerna av AI-verktyg för ett företag?',
    answer: 'Ofta ja i startskedet. Begränsningarna märks först vid högre volym eller när ni behöver koppla verktyget mot era egna system — då krävs vanligen en betald affärsplan.',
  },
  {
    question: 'Vilka AI-verktyg klassas som högrisk enligt EU:s AI-förordning?',
    answer: 'Det handlar framför allt om AI som används i beslut som påverkar människor direkt, till exempel rekrytering, kreditbedömning och vissa former av övervakning. Vanliga kontorsverktyg för textutkast och sammanfattningar hamnar normalt i lägre riskkategorier. Läs mer i vår guide om AI och GDPR för svenska företag.',
  },
];

async function main() {
  const { data, error: readErr } = await db.from('articles').select('content_mdx').eq('path', '/ai-verktyg/foretag').single();
  if (readErr || !data) { console.error('read error', readErr); process.exit(1); }

  const { error } = await db
    .from('articles')
    .update({ title, excerpt, content_mdx, faq, seo_title: 'AI för företag 2026 — verktyg & guide', seo_description: excerpt })
    .eq('path', '/ai-verktyg/foretag');
  if (error) { console.error(error); process.exit(1); }
  console.log('OK: /ai-verktyg/foretag omskriven (content-only, published_at/featured_image orort).');
}
main();
