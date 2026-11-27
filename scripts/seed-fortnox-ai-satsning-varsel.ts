/**
 * Nyhetsartikel: Fortnox satsar 5 miljarder kronor på AI över fem år och
 * varslar 200 tjänster (meddelat 16 november 2026). Kopplar mot våra egna
 * Fortnox-recensioner och ekonomi/redovisnings-AI-hubbar, samt bollar kring
 * vad det kan betyda för bokförings-/redovisningsyrket framöver.
 * published_at=null — väntar på granskning + bild.
 *
 *   npx tsx -r dotenv/config scripts/seed-fortnox-ai-satsning-varsel.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const title = 'Fortnox satsar 5 miljarder på AI – och varslar 200 anställda';
const excerpt =
  'Fortnox meddelade den 16 november 2026 att bolaget investerar 5 miljarder kronor i AI, infrastruktur och teknik över fem år – samtidigt som 200 tjänster varslas. Vd Tommy Eklund beskriver det som ett skifte från att använda AI till att bygga hela bolaget kring det. Vad betyder det för bokföringsbranschen framöver?';

const content_mdx = `<p>Affärssystembolaget <strong>Fortnox</strong> meddelade den 16 november 2026 att man investerar <strong>5 miljarder kronor</strong> i AI, infrastruktur och teknik under de kommande fem åren. Samma dag varslades <strong>200 tjänster</strong>. Vd Tommy Eklund formulerade det som en gränsdragning: "Med den här satsningen går vi från att använda AI till att bygga hela Fortnox kring AI." Det låter som ett pressmeddelande-citat vilket det bokstavligen är, men kombinationen av de två beskeden samma dag är ovanligt rak för ett svenskt bolag: oftast separeras investeringsbesked och varsel i tid, eller så nämns AI aldrig alls i varselmotiveringen trots att alla vet att det är därför.</p>

<h2>Det här har Fortnox faktiskt sagt — och inte sagt</h2>
<p>Enligt pressmeddelandet handlar satsningen om att bygga AI-infrastruktur i egen regi i bolagets tre svenska datacenter, och om "förändrade roller och arbetssätt i hela organisationen". Det är en medvetet bred formulering. Fortnox har inte offentliggjort vilka avdelningar eller funktioner som berörs av varslet, vilka konkreta AI-produkter pengarna går till, eller hur många av de 200 tjänsterna som faktiskt försvinner i slutändan — fackliga förhandlingar och varsel till Arbetsförmedlingen pågår, och bolaget är tydligt med att inga beslut tas innan de är klara. Uppgifter om Fortnox totala personalstyrka skiljer sig dessutom åt mellan källor (allt från runt 900 till drygt 1 200 anställda beroende på mätpunkt), vilket gör det svårt att själv räkna ut hur stor andel av styrkan 200 tjänster faktiskt motsvarar.</p>
<p>Kort sagt: det konkreta beskedet är pengarna och varselsiffran. Resten — vad AI:n faktiskt kommer göra i produkten, och vilka jobb som försvinner — är fortfarande obesvarat, trots pressmeddelandets självsäkra ton. Vi har själva gått igenom vad Fortnox AI-funktioner faktiskt klarar av i dagsläget i <a href="/ai-verktyg/fortnox-ai/">vår recension av Fortnox AI</a> — det är den nivån satsningen nu siktar på att bygga vidare från, inte från noll. Ingenstans i pressmeddelandet nämns heller några prishöjningar kopplade till satsningen, så kunderna får tills vidare räkna med att notan för den här AI-omställningen inte hamnar direkt på fakturan.</p>
<p>Värt att ha med sig som bakgrund: Fortnox är sedan sommaren 2025 inte längre börsnoterat. Bolaget togs bort från Nasdaq Stockholm i samband med att riskkapitalbolaget EQT och storägaren Olof Hallrups bolag First Kraft tog över ägandet via förvärvsvehikeln Omega II. Det gör att ett besked av den här typen — en femårig miljardsatsning kombinerad med ett varsel — kan fattas på en tidshorisont och med en riskaptit som ett noterat bolag med kvartalsrapportering sällan tillåter sig.</p>

<h2>Fortnox är inte ensamma — mönstret syns redan hos flera andra bolag</h2>
<p>Det som gör Fortnox-beskedet läsvärt är inte att det är unikt, utan att det är en lokal, konkret version av ett mönster som redan etablerat sig internationellt under 2026. Betalbolaget <strong>Block</strong> (Jack Dorseys bolag) har skurit sin personalstyrka från över 10 000 till under 6 000 anställda och beskriver det själva som ett "paradigmskifte". <strong>Cloudflare</strong> sa i maj upp drygt 1 100 roller — ungefär en femtedel av styrkan — och pekade uttryckligen på att den interna AI-användningen ökat med över 600 procent på tre månader som förklaring. Och svenska <strong>Klarna</strong> har gått från runt 7 000 anställda 2022 till omkring 3 000 i dag, delvis genom att inte återanställa på roller där AI tagit över arbetsuppgifterna.</p>
<p>Samtidigt finns en rejäl skeptisk motvikt värd att ta med sig: <strong>Sam Altman</strong> på OpenAI har själv varnat för att bolag skyller varsel på AI som de ändå hade genomfört av andra skäl — kostnadsbesparingar, konjunktur, omstruktureringar efter ett ägarbyte. Realtid har ställt samma fråga om flera svenska techvarsel 2026, bland annat hos säkerhetsbolaget Deepwatch, och landat i att det ofta är svårt att avgöra hur mycket av sanningen "AI" faktiskt täcker i en varselmotivering. Fortnox pressmeddelande ger oss ingen anledning att vara extra misstänksamma i just det här fallet — men det är värt att hålla i minnet att "AI-satsning" numera också fungerar som en bekväm rubrik för varsel som annars hade krävt en mindre säljande förklaring.</p>

<h2>Konkurrensen kör redan samma race</h2>
<p>Det som gör satsningen svår att ignorera för konkurrenterna är att den största rivalen redan är i gång. <strong>Visma</strong>, som äger bland annat Visma Spcs och e-conomic, har ett uttalat koncernmål för 2026 om att gå från ren AI-assistans till att kunderna faktiskt jobbar med AI-agenter i produkten, med omkring 250 pågående AI-initiativ inom koncernen. Visma Spcs har redan lanserat en AI-assistent riktad mot hundratusentals svenska småföretagare, och bolagets egen retorik kring sitt bokföringsportfölj (bland annat via Dinero) är uttryckligen att göra "manuell bokföring till historia". Fortnox miljardsatsning är med andra ord inte ett första AI-drag i branschen — det är ett svar på att konkurrenten redan ligger före i hur mycket man pratar om agentisk AI i produkten, och ett sätt att inte halka efter i en marknad där de två bolagen i praktiken delar på den svenska bokföringsmarknaden mellan sig.</p>

<h2>Vad det kan betyda för bokförings- och redovisningsbranschen</h2>
<p>Fortnox är Sveriges mest använda bokföringsprogram, med en stor del av kundbasen hos <a href="/ai-verktyg/fortnox-redovisning/">redovisningsbyråer via Fortnox Redovisning</a> snarare än hos enskilda företag direkt. Det gör att effekterna av satsningen — om den infrias som utlovat — i första hand landar hos byråerna, inte hos slutkunderna. Några saker värda att spekulera i, med tydlig reservation för att det är spekulation och inte något Fortnox själva uttalat sig om:</p>
<ul>
<li><strong>Rutinmomenten försvinner snabbare än branschen räknat med.</strong> Kontoförslag och avvikelsedetektering finns redan; en satsning i den här storleksordningen pekar mot att fakturamatchning, periodisering och löpande bokföring blir helautomatiska snarare än AI-assisterade inom några år, inte "någon gång i framtiden".</li>
<li><strong>Press nedåt på just de juniora rollerna.</strong> Det är i praktiken de löpande, repetitiva arbetsuppgifterna som nyanställda redovisningskonsulter typiskt tränas upp på hos byråer. Om de automatiseras bort försvinner också den naturliga ingången till yrket — vilket på sikt kan bli ett större branschproblem än själva jobbtappet, eftersom det blir svårare att utbilda nästa generations seniora rådgivare.</li>
<li><strong>Byråernas faktureringsmodell blir svårare att försvara.</strong> Fakturering per bokförd verifikation eller nedlagd timme blir ett sämre säljargument när en stor del av det arbetet görs av programvaran. Byråer som inte redan börjat prissätta efter rådgivningsvärde snarare än volym kommer sannolikt tvingas dit snabbare än de planerat.</li>
<li><strong>En snabbare konsolideringsvåg mellan Fortnox och Visma.</strong> Med SCB:s siffror om att andelen svenska företag som använder AI gått från drygt 25 till 49 procent på två år som bakgrund, är det rimligt att vänta sig att mindre, fristående bokföringsaktörer får allt svårare att konkurrera mot de två stora plattformarnas AI-investeringstakt — vilket kan driva fler uppköp och nedläggningar bland de mindre spelarna.</li>
</ul>
<p>Vi uppdaterar artikeln om Fortnox konkretiserar vad satsningen faktiskt innebär i produkten, eller när förhandlingarna om varslet är klara. Funderar ni redan nu på alternativ eller vill jämföra läget, har vi samlat det i <a href="/basta-bokforingsprogram-med-ai-2026/">AI-bokföring 2026 — bästa programmen och vad de kostar</a> och i vår bredare guide till <a href="/ai-verktyg/redovisning/">AI-verktyg för redovisningsbyråer & revision</a>.</p>

<h2>Källor</h2>
<p>Fortnox eget pressmeddelande (16 november 2026) samt rapportering från Placera/Finwire, Realtid, EFN och Dagens PS om Fortnox-beskedet; Realtid om Block, Cloudflare, Klarna och Deepwatch; Visma AB:s egen kommunikation och Sifted om Vismas AI-satsning i bokföringsportföljen.</p>`;

async function main() {
  const row = {
    slug: 'fortnox-satsar-5-miljarder-ai-varslar-200',
    title,
    excerpt,
    content_mdx,
    faq: null,
    category: 'foretag-aktorer',
    tags: ['Fortnox', 'AI', 'bokföring', 'redovisning', 'varsel'],
    featured_image: null,
    type: 'post',
    path: '/fortnox-satsar-5-miljarder-ai-varslar-200',
    parent_slug: null,
    affiliate_url: null,
    published_at: null,
    seo_title: 'Fortnox satsar 5 mdkr på AI – varslar 200',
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
