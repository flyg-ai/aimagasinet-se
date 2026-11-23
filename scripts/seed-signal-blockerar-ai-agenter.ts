/**
 * Nyhetsartikel: Signal blockerar skärmdumpar som standard mot AI-agenter.
 * Primärkällor: The Hacker News (21 nov 2026) + Engadget (20 nov 2026), båda
 * citerar Signals egen blogg (signal.org/blog/protecting-your-privacy/).
 * published_at=null — väntar på granskning + bild.
 *
 *   npx tsx -r dotenv/config scripts/seed-signal-blockerar-ai-agenter.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const title = 'Signal blockerar skärmdumpar som standard — för att stoppa AI-agenter från att läsa dina chattar';
const excerpt =
  'Signal kallar operativsystemens inbyggda AI-agenter ett "existentiellt hot" mot sin egen integritetsgaranti och börjar nu blockera skärmdumpar på iPhone och Android som standard. Skyddet är enligt Signal själva ofullständigt — och Mac saknar det helt.';

const content_mdx = `<p>Signal meddelade fredagen den 20 november 2026 att appen som standard börjar blockera skärmdumpar på iOS och Android — specifikt riktat mot de AI-agenter som operativsystemen numera bygger in och som kan läsa av vad som visas på skärmen. Signal Foundations ordförande Meredith Whittaker kallar utvecklingen ett "existentiellt hot" mot bolagets möjlighet att garantera användarnas integritet på egen hand.</p>

<p>Bakgrunden är enkel: ju mer operativsystemen bygger in AI-assistenter som kan se och agera på det som visas på skärmen, desto mindre spelar det roll att ett meddelande är kryptografiskt skyddat mellan avsändare och mottagare — om en AI-agent kan "titta" på skärmen och läsa innehållet rakt av. Whittaker beskriver det som att OS-agenterna "skannar" informationen på skärmen för att få tillgång till den.</p>

<h2>Vad som faktiskt ändras</h2>
<p>På iOS är en ny inställning, "Block Siri AI", påslagen som standard under Inställningar → Integritet → Appsäkerhet, riktad mot de agentiska funktionerna i iOS 27 (Siri, Sök och förslag). Apple har även aviserat en kommande "Excluded Apps"-funktion i iOS 27.2 som ger mer finkornig kontroll.</p>
<p>På Android används Signals befintliga inställning "Skärmsäkerhet", som nu även kan upptäcka när en AI-assistent försöker läsa av Signal-skärmen och blockera det. Google adresserar motsvarande problem på sin sida genom inställningar för "Anslutna appar" kopplat till Gemini Intelligence.</p>
<p>Båda artiklarna pekar också ut <a href="/gemini-computer-use-generellt-tillgangligt/">Googles Gemini Computer Use</a> och liknande agentfunktioner som en del av samma bredare trend — AI som får allt djupare åtkomst till vad som händer på enheten, inte bara i webbläsaren.</p>

<h2>Meta Muse redan rapporterad ha läst Signal-meddelanden</h2>
<p>Enligt Reuters, citerat av båda källorna, har Metas AI-agent Muse redan lästs av Signal-meddelanden i praktiken — på Android via behörigheter som beviljats vid installation samt via notiser, och på Mac via tillgänglighetsfunktioner (accessibility) och skärmdumpsverktyg. Det är precis den typen av scenario Signals nya skydd är byggt för att stoppa, även om det inte täcker alla vägar in.</p>

<h2>Signal säger själva att skyddet är ofullständigt</h2>
<p>Signal är ovanligt tydliga med begränsningarna i sin egen lösning. Skärmdumpsblockering stoppar inte andra sätt för en AI-agent att komma åt appdata, till exempel innehåll som redan finns sparat på enhetens filsystem. Blockerar du på din egen enhet hindrar det inte heller en AI-assistent från att läsa dina meddelanden på mottagarens enhet om den personen valt att inte skydda sin egen. Och på Mac finns överhuvudtaget inget användarskydd i dagsläget — Apple har däremot aviserat mer finkorniga datakontroller i kommande macOS-versioner, inklusive för AI-agent-appar.</p>
<p>Signals egen slutsats är att lösningen är ett plåster, inte en permanent fix. Bolaget efterlyser att operativsystemtillverkarna själva bygger in ett standardiserat, väldokumenterat sätt för apputvecklare att helt undanta sin app från AI-agenters dataåtkomst — något som enligt Signal inte finns i dag utan att göra drastiska avkall på den vanliga användarupplevelsen.</p>

<h2>Vad det betyder för er</h2>
<p>Oavsett om ni själva använder Signal är poängen som Whittaker gör bredare än en enskild app: AI-agenter inbyggda i operativsystem (Siri, Gemini, Copilot/Recall, Metas Muse) suddar ut gränsen mellan "min data är krypterad" och "min data är privat", eftersom agenten i praktiken kan läsa av vad som helst som visas på skärmen oavsett kryptering i transit. Det är samma underliggande mönster som gör <a href="/chatgpt-business-hub-sa-hanger-det-ihop-med-wallet/">ChatGPT Business Hub och agentiska köpflöden</a> både kraftfulla och svåra att resonera om ur ett integritetsperspektiv — en agent som kan se och agera åt dig behöver per definition se väldigt mycket.</p>

<p>Vill du gå igenom dina egna inställningar steg för steg? Vi har en separat guide: <a href="/ai-agenter-las-din-skarm-sa-skyddar-du-dig/">AI-agenter kan läsa din skärm — så skyddar du dig</a>.</p>

<h2>Källor</h2>
<p>The Hacker News (21 november 2026) och Engadget (20 november 2026), båda med hänvisning till Signals egen blogg (signal.org/blog/protecting-your-privacy/) och Reuters rapportering om Meta Muse.</p>`;

const faq = [
  {
    question: 'Blockerar Signal alla skärmdumpar nu?',
    answer: 'Nej, skyddet är specifikt riktat mot AI-agenter som försöker läsa av skärmen (Siri, Gemini och liknande), inte mot vanliga skärmdumpar generellt. På iOS är inställningen "Block Siri AI" påslagen som standard, och användare kan välja att stänga av den.',
  },
  {
    question: 'Är Mac skyddat mot AI-agenter som läser Signal?',
    answer: 'Nej. Enligt rapporteringen finns i dagsläget inget användarskydd alls på Mac. Apple har aviserat mer finkorniga datakontroller i kommande macOS-versioner som ska omfatta AI-agent-appar, men det är ännu inte på plats.',
  },
  {
    question: 'Räcker Signals skärmdumpsblockering för att skydda mina meddelanden helt?',
    answer: 'Nej, Signal säger själva att skyddet är ofullständigt. Det stoppar inte en AI-agent från att läsa redan sparad data via enhetens filsystem, och det hindrar inte heller att din mottagare läses av på sin egen enhet om de inte aktiverat samma skydd.',
  },
];

async function main() {
  const row = {
    slug: 'signal-blockerar-skarmdumpar-mot-ai-agenter',
    title,
    excerpt,
    content_mdx,
    faq,
    category: 'ai-sakerhet-etik',
    tags: ['Signal', 'Integritet', 'AI-agenter', 'Sakerhet', 'Meta Muse'],
    featured_image: null,
    type: 'post',
    path: '/signal-blockerar-skarmdumpar-mot-ai-agenter',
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
