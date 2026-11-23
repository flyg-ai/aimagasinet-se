/**
 * Guide (evergreen companion till Signal-nyheten): AI-agenter som kan läsa
 * skärmen/enheten — vad det är, vilka skydd som faktiskt finns per plattform,
 * och hur du stänger av det du inte vill ha på.
 * published_at=null — väntar på granskning + bild.
 *
 *   npx tsx -r dotenv/config scripts/seed-ai-agenter-las-din-skarm-guide.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const title = 'AI-agenter kan läsa din skärm och dina appar — så skyddar du dig (2026)';
const excerpt =
  'Siri, Gemini, Copilot Recall och Metas Muse kan numera se och agera på vad som visas på din skärm. Här är vad det faktiskt innebär, vilka inställningar som finns på varje plattform, och var skydden fortfarande har hål.';

const content_mdx = `<p>Under 2026 har alla stora operativsystem börjat bygga in AI-agenter som gör mer än att svara på frågor — de kan se vad som visas på skärmen, styra appar åt dig och i vissa fall agera i bakgrunden utan att du aktivt startat uppgiften. Det är bekvämt. Det är också en ny typ av integritetsrisk som de flesta inte har tänkt igenom: en agent som kan "se" din skärm kan i praktiken läsa precis allt som visas där, oavsett om det är ett krypterat meddelande, ett bankkonto eller ett privat dokument.</p>

<p>Den här guiden går igenom vad som faktiskt pågår, konkret per plattform, och vilka inställningar som finns att stänga av just nu — med tydlig markering av var skydden fortfarande är ofullständiga.</p>

<h2>Varför det här blivit ett problem 2026</h2>
<p>Skillnaden mot tidigare AI-assistenter är att de nya är agentiska — de kan utföra flerstegsuppgifter över flera appar, inte bara svara i en chattruta. <a href="/gemini-computer-use-generellt-tillgangligt/">Googles Gemini Computer Use</a> är ett exempel: AI:n kan navigera i appar och på webbplatser åt dig i en separat bakgrundsfönster. Apples Siri i iOS 27 och Microsofts Windows Recall fungerar på liknande sätt, fast med egna begränsningar och behörighetsmodeller.</p>
<p>Signal Foundations ordförande Meredith Whittaker formulerade problemet skarpt när bolaget i november 2026 införde skärmdumpsblockering mot just AI-agenter: dessa agenter "skannar" informationen på skärmen för att fungera, vilket enligt henne gör dem till "ett existentiellt hot" mot möjligheten att garantera användares integritet oberoende av operativsystemet. Det ledde till konkreta skydd i Signal-appen — läs mer i vår genomgång av <a href="/signal-blockerar-skarmdumpar-mot-ai-agenter/">Signals nya skärmdumpsblockering</a> — men problemet är generellt, inte unikt för en enskild app.</p>

<h2>iPhone (iOS)</h2>
<p>Gå till <strong>Inställningar → Integritet → Appsäkerhet</strong> för att se och justera vilka appar som tillåter AI-agentsåtkomst (till exempel inställningen "Block Siri AI" som flera appar, inklusive Signal, nu sätter på som standard). I iOS 27.2 har Apple aviserat en kommande funktion kallad "Excluded Apps" som ger mer finkornig kontroll över vilka appar som helt undantas från agentåtkomst — kolla om den är utrullad på din version.</p>

<h2>Android</h2>
<p>Android har länge haft inställningen <strong>Skärmsäkerhet</strong> (Settings → Integritet → Appsäkerhet på de flesta tillverkares gränssnitt), som ursprungligen byggdes för att blockera skärmdumpar i känsliga appar. Den funktionen har nu utökats hos flera apptillverkare till att även upptäcka när en AI-assistent försöker läsa av skärmen. Googles egen Gemini Intelligence har separata inställningar under <strong>Anslutna appar</strong> där du ser och kan återkalla vilka appar Gemini fått tillgång till.</p>

<h2>Windows (Recall)</h2>
<p>Microsofts Recall-funktion tar periodiska "minnesbilder" av skärmen för att senare kunna söka i vad du gjort. Flera appar, Signal inräknat, har sedan tidigare egna skydd mot att just deras fönster fångas in av Recall. Du kan också stänga av Recall helt i Windows-inställningarna om du inte vill använda funktionen alls.</p>

<h2>Mac — det svaga länken just nu</h2>
<p>Här är läget sämst: enligt novemberrapporteringen om Signals nya skydd finns i dagsläget <strong>inget användarskydd alls</strong> mot AI-agenter på Mac. Metas agent Muse har enligt Reuters redan visat sig kunna läsa Signal-meddelanden på Mac via systemets tillgänglighetsfunktioner (accessibility) och skärmdumpsverktyg — samma mekanismer som skärmläsare och andra hjälpmedelsverktyg använder, vilket gör dem svåra att blockera utan att samtidigt slå ut legitima hjälpmedel. Apple har aviserat mer finkorniga datakontroller i en kommande macOS-version, inklusive för AI-agent-appar, men inget är på plats ännu. Håll koll på <strong>Systeminställningar → Integritet och säkerhet → Tillgänglighet</strong> och granska regelbundet vilka appar som faktiskt har den behörigheten.</p>

<h2>Generella principer, oavsett plattform</h2>
<ul>
<li><strong>Behandla skärmåtkomst som vilken känslig behörighet som helst.</strong> Samma försiktighet du redan har kring kamera, mikrofon och plats bör gälla för "läs min skärm"/"styr mina appar".</li>
<li><strong>Granska behörigheter regelbundet, inte bara vid installation.</strong> Agentfunktioner läggs ofta till i senare uppdateringar av appar du redan installerat och godkänt för länge sedan.</li>
<li><strong>Anta att synligt innehåll kan läsas om agenten har åtkomst.</strong> Kryptering i transit (som i Signal) skyddar inte mot en agent som läser av det som redan visas okrypterat på skärmen.</li>
<li><strong>Skyddet gäller bara din egen enhet.</strong> Om du skickar ett meddelande till någon som själv tillåter AI-agentåtkomst kan ditt meddelande ändå läsas av på deras sida, oavsett vad du ställt in.</li>
</ul>

<h2>Vad skydden inte löser</h2>
<p>Även de bästa inställningarna ovan är, enligt leverantörerna själva, ofullständiga. Skärmdumpsblockering stoppar inte en agent från att läsa data som redan finns sparad på enhetens filsystem. Det finns heller inget sätt idag att helt och standardiserat undanta en app från all AI-agentåtkomst på något av de stora operativsystemen — något både Signal och flera säkerhetsforskare efterlyser. Tills dess är de plattformsspecifika inställningarna ovan det bästa skydd som faktiskt går att sätta upp själv.</p>

<h2>Vanliga frågor</h2>

<h2>Källor</h2>
<p>Baserat på rapportering om Signals skärmdumpsskydd (november 2026, The Hacker News och Engadget, med hänvisning till Signals egen blogg och Reuters rapportering om Meta Muse), samt offentlig dokumentation om Gemini Computer Use, iOS 27 och Windows Recall.</p>`;

const faq = [
  {
    question: 'Kan Siri eller Gemini verkligen läsa vad jag skriver i andra appar?',
    answer: 'Ja, i den mån appen har aktiverat eller tillåtit agentiska funktioner i operativsystemet. Siri i iOS 27 och Googles Gemini Intelligence kan båda interagera med och läsa av innehåll i andra appar som en del av sina agentfunktioner, om inte appen eller användaren aktivt blockerat det.',
  },
  {
    question: 'Hur stänger jag av att AI-agenter läser av en specifik app?',
    answer: 'På iPhone: Inställningar → Integritet → Appsäkerhet, leta efter alternativ som "Block [AI-namn]" för den specifika appen. På Android: Inställningar → Integritet → Appsäkerhet för Skärmsäkerhet, samt Anslutna appar för Gemini specifikt. På Mac finns i dagsläget inget motsvarande användarskydd.',
  },
  {
    question: 'Är det säkrare att inte uppdatera till de senaste OS-versionerna?',
    answer: 'Inte nödvändigtvis — nyare versioner (som iOS 27.2) introducerar också mer finkorniga kontroller för att begränsa AI-agenters åtkomst, inte bara nya agentfunktioner. Det viktiga är att aktivt granska och justera inställningarna efter varje större uppdatering snarare än att anta att standardinställningarna skyddar dig tillräckligt.',
  },
  {
    question: 'Skyddar ett lösenord eller Face ID mot att AI-agenter läser min skärm?',
    answer: 'Nej, de skyddar bara mot obehörig åtkomst till enheten i stängt läge. Om du är inloggad och en app har beviljats agentåtkomst kan agenten läsa det som visas på skärmen oavsett vilket lås du har på själva enheten.',
  },
];

async function main() {
  const row = {
    slug: 'ai-agenter-las-din-skarm-sa-skyddar-du-dig',
    title,
    excerpt,
    content_mdx,
    faq,
    category: 'ai-sakerhet-etik',
    tags: ['Integritet', 'AI-agenter', 'Sakerhet', 'Guide', 'Signal'],
    featured_image: null,
    type: 'post',
    path: '/ai-agenter-las-din-skarm-sa-skyddar-du-dig',
    parent_slug: null,
    affiliate_url: null,
    published_at: null,
    seo_title: title,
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
