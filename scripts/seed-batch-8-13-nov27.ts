/**
 * Seedar draft 8-13 (nyhetsbatch 2026-11-27) som utkast (published_at: null, featured_image: null).
 *
 *   npx tsx -r dotenv/config scripts/seed-batch-8-13-nov27.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const p = (t: string) => `<p>${t}</p>`;
const h2 = (t: string) => `<h2>${t}</h2>`;

const rows = [
  {
    slug: 'nvidia-pausar-ai-serverleveranser-sydostasien',
    title: 'Nvidia pausar AI-serverleveranser till fyra länder i Sydostasien',
    excerpt: 'Nvidia har satt leveranser av AI-servrar till fyra länder i Sydostasien på paus i väntan på tydligare besked om nya amerikanska exportregler, samtidigt som banker fryser datacenterlån i regionen.',
    category: 'lagstiftning-policy',
    tags: ['nvidia', 'exportregler', 'sydostasien', 'chip'],
    seo_title: 'Nvidia pausar AI-servrar till Sydostasien',
    content_mdx: [
      p('Nvidia har enligt Financial Times satt leveranser av AI-servrar till fyra länder i Sydostasien på paus, i väntan på tydligare besked om hur de senaste amerikanska exportreglerna ska tolkas. Beslutet kommer samtidigt som banker rapporteras ha frusit datacenterlån för miljarder dollar i regionen, enligt flera källor, efter samma regelverk.'),
      h2('Vad pausen faktiskt gäller'),
      p('De fyra länderna har inte namngivits i detalj i den ursprungliga rapporteringen, men bakgrunden är tydlig: USA:s exportkontrollmyndighet BIS har under hösten skärpt reglerna för vilka länder som får ta emot avancerad AI-hårdvara, med särskilt fokus på att förhindra att kinesiska aktörer får tillgång till amerikansk chipteknik via omvägar genom tredjeländer. Flera länder i Sydostasien har byggt upp betydande datacenterkapacitet de senaste åren, delvis just för att fungera som regionala nav för AI-beräkning — vilket också gjort dem till en känslig punkt i exportkontrollen.'),
      p('För Nvidia handlar pausen sannolikt om att undvika att hamna i en situation där redan levererad hårdvara retroaktivt bedöms strida mot de nya reglerna, med de juridiska och politiska komplikationer det skulle innebära. Det är en försiktighetsåtgärd snarare än ett permanent stopp, men den påverkar ändå konkreta, redan planerade affärer.'),
      h2('Bankerna fryser lån parallellt'),
      p('Att banker samtidigt rapporteras frysa datacenterlån för miljarder dollar i regionen förstärker bilden av att osäkerheten kring regelverket sprider sig bortom Nvidia självt. Datacenterprojekt finansieras ofta med stora lån mot framtida intäkter från uthyrd beräkningskraft — och när det är oklart om den beräkningskraften ens får installeras enligt gällande exportregler, blir det svårare för banker att bedöma risken i de lånen. Det skapar en kedjeeffekt där ett enskilt regelbeslut i Washington får konsekvenser för finansieringen av fysisk infrastruktur tusentals mil bort.'),
      h2('En del av ett bredare mönster'),
      p('Det här är inte första gången i höst som exportkontroll skapar friktion för Nvidias internationella affärer — bolaget navigerar redan en politisk dragkamp i Washington kring ägarskap, utredningar och Kina-relaterade frågor. Sydostasien-pausen lägger till ytterligare ett lager av osäkerhet ovanpå det, och visar hur snabbt regeländringar i ett enda land kan få globala konsekvenser för ett bolag vars hårdvara i praktiken underbygger större delen av världens AI-infrastruktur.'),
    ].join('\n'),
  },
  {
    slug: 'sp-overvager-nedgradering-nvidia-key-man-risk',
    title: 'S&P överväger att nedgradera Nvidias kreditbetyg — pekar på "key man risk"',
    excerpt: 'S&P Global har satt Nvidia på bevakningslista för en möjlig kreditnedgradering, med en ovanlig motivering: risker kopplade till bolagsstyrning och till vd Jensen Huang personligen.',
    category: 'foretag-aktorer',
    tags: ['nvidia', 'jensen-huang', 'kreditbetyg', 'sp-global'],
    seo_title: 'S&P överväger Nvidia-nedgradering',
    content_mdx: [
      p('Kreditvärderingsinstitutet S&P Global har satt Nvidia på sin bevakningslista för en möjlig nedgradering, med en motivering som sällan används om bolag av Nvidias storlek: risker kopplade till bolagsstyrning och till en enskild person, vd Jensen Huang. <a href="/vd-beroendet-i-ai-jattarna-key-man-risk/">Vi har tidigare skrivit om det här fenomenet, key man risk, och varför det är särskilt uttalat i AI-branschen</a> — nu finns alltså den konkreta, formella bekräftelsen från en av marknadens egna kreditanalytiker.'),
      h2('Vad S&P faktiskt flaggar'),
      p('En bevakningslista för möjlig nedgradering betyder inte att betyget sänkts än, utan att S&P signalerar förhöjd osäkerhet som kan leda dit inom en begränsad tidsperiod, normalt några månader. Motiveringen enligt rapporteringen rör dels styrningsfrågor — hur Nvidias styrelse hanterat höstens turbulens kring Huang — dels den mer grundläggande oron att en alltför stor del av bolagets strategiska relationer, särskilt de politiska kring Kina-affären, i praktiken vilar på en enskild persons förtroende och kontakter snarare än på institutionella strukturer.'),
      p('Det är ovanligt att ett kreditinstitut explicit namnger en vd som en riskfaktor i sig, snarare än att bedöma bolagets finansiella ställning i mer traditionella termer som skuldsättning eller kassaflöde. Men det säger något om hur ovanlig hösten varit: en vd som avgick och återinsattes inom två veckor, en styrelse som tvingades göra en offentlig helomvändning, och en pågående politisk dragkamp i Washington om vem som egentligen har kontroll över bolagets framtid.'),
      h2('Marknadens reaktion'),
      p('En nedgradering skulle i praktiken göra det dyrare för Nvidia att låna pengar, eftersom lägre kreditbetyg normalt innebär högre ränta på obligationer och lån. För ett bolag av Nvidias storlek är det kortsiktigt hanterbart, men signalvärdet är större än den direkta kostnaden: om en av världens största kreditvärderare offentligt flaggar att ett enskilt bolags stabilitet hänger på en enskild människas tillgänglighet och politiska relationer, blir det svårare för andra investerare att avfärda frågan som överdriven.'),
      h2('Kopplingen till det bredare mönstret'),
      p('Nvidia är inte det enda AI-bolaget där den här typen av beroende diskuterats den senaste tiden — samma fråga har ställts om Anthropic, OpenAI och Elon Musks bolagssfär. Det som gör S&P:s besked annorlunda är att det kommer från en aktör vars uppgift specifikt är att bedöma finansiell risk, inte från kommentatorer eller konkurrenter. När kreditanalytiker börjar prissätta en enskild persons privatliv och politiska exponering som en materiell risk, är det ett tecken på att frågan flyttat från teoretisk oro till konkret marknadsbedömning.'),
    ].join('\n'),
  },
  {
    slug: 'openai-slar-ihop-chat-work-chatgpt-anvandargranser',
    title: 'OpenAI slår ihop Chat och Work i ChatGPT — tyngre användare kan nå gränser snabbare',
    excerpt: 'OpenAI testar ett sammanslaget Chat/Work-gränssnitt i ChatGPT med en grupp Pro-användare, och varnar samtidigt för att delade användningsgränser kan göra att tunga användare slår i taket snabbare.',
    category: 'teknik-modeller',
    tags: ['openai', 'chatgpt', 'produktnyhet'],
    seo_title: 'OpenAI slår ihop Chat och Work i ChatGPT',
    content_mdx: [
      p('OpenAI testar att slå ihop de separata Chat- och Work-flikarna i ChatGPT till ett enda gränssnitt, med ett mindre antal Pro-användare i en tidig testgrupp. Samtidigt varnar bolaget för att tunga användare kan nå sina användningsgränser snabbare än tidigare när de två lägena delar på samma kvot.'),
      h2('Varför två flikar blir en'),
      p('Chat- och Work-lägena i ChatGPT har hittills varit separerade: Chat för mer allmän, konversationsbaserad användning, Work för uppgifter kopplade till dokument, kalkylblad och mer strukturerat arbete, ofta med tillgång till fler verktyg och integrationer. Genom att slå ihop dem i ett gränssnitt vill OpenAI sannolikt minska förvirringen kring vilket läge som passar för vilken uppgift — en vanlig källa till friktion för användare som inte varit säkra på var en viss fråga eller uppgift hör hemma.'),
      p('Testet är i ett tidigt skede och omfattar bara en del av Pro-användarna, vilket betyder att OpenAI sannolikt utvärderar hur sammanslagningen påverkar användningsmönster innan ett bredare utrullningsbeslut tas.'),
      h2('Gränserna är den egentliga nyheten'),
      p('Det som väckt mest uppmärksamhet är inte själva sammanslagningen i sig, utan att OpenAI varnat för att tyngre användare kan nå sina gränser snabbare som en konsekvens. När Chat och Work delar på en gemensam användningskvot istället för att ha separata gränser per läge, innebär det i praktiken att en användare som tidigare kunnat växla mellan lägena för att "återställa" sin kapacitet nu förbrukar av samma pott oavsett vilket läge frågan ställs i.'),
      p('För abonnenter som använder ChatGPT intensivt i båda lägena — till exempel för både allmänna frågor och strukturerat arbete under samma arbetsdag — kan det innebära att de upplever gränserna som strängare än innan, även om den totala kvoten formellt sett inte ändrats. OpenAI har tidigare under hösten även behövt rätta till ett prisfel som gjorde att GPT-6.2-användare nådde sina gränser snabbare än avsett, vilket gör den här förändringen till ytterligare en påminnelse om hur känsliga användarupplevelsen är för exakt hur gränser och kvoter är konstruerade bakom kulisserna.'),
      h2('Vad det betyder för användare'),
      p('Så länge testet bara omfattar en del av Pro-användarna är det för tidigt att säga om sammanslagningen blir permanent eller hur gränserna i slutändan kommer att se ut för alla användare. Men kombinationen av ett förenklat gränssnitt och en delad användningskvot är ett tydligt exempel på hur produktförändringar som ser ut som ren förenkling på ytan kan ha påtagliga konsekvenser för hur mycket en tjänst faktiskt går att använda i praktiken.'),
    ].join('\n'),
  },
  {
    slug: 'rise-ojebyn-testar-humanoida-robotar-industrin',
    title: 'RISE i Öjebyn testar humanoida robotar för svensk industri',
    excerpt: 'Forskningsinstitutet RISE testar humanoida robotar för industriell användning i Öjebyn — ett bredare forskningsprojekt än Volvos pågående pilot med Hexagons robot AEON i Gent.',
    category: 'forskning-utveckling',
    tags: ['rise', 'robotar', 'automation', 'forskning'],
    seo_title: 'RISE testar humanoida robotar i Öjebyn',
    content_mdx: [
      p('Forskningsinstitutet RISE testar humanoida robotar för industriell användning vid sin anläggning i Öjebyn utanför Piteå. Det är ett bredare, mer förutsättningslöst forskningsprojekt än <a href="/volvo-tranar-humanoida-robotar-fabriksjobb-samtidigt-2500-forsvinner/">Volvos pågående pilot med Hexagons robot AEON i Gent</a> — RISE utvärderar tekniken generellt för svensk industri, inte för en specifik tillverkares produktionslinje.'),
      h2('Ett forskningsinstitut, inte en enskild tillverkare'),
      p('Skillnaden mellan RISE:s projekt och Volvos pilot är viktig. Där Volvo testar en specifik robotmodell i en specifik fabrik för specifika arbetsmoment, är RISE:s roll att fungera som en neutral testmiljö som flera svenska industriaktörer kan dra nytta av. Öjebyn-anläggningen används sedan tidigare för tester av automation och robotik i tuffa industriella miljöer, vilket gör den till en naturlig plats att utvärdera hur humanoida robotar klarar förhållanden som skiljer sig från de kontrollerade labbmiljöer där tekniken ofta utvecklats.'),
      p('Det här är ett mönster som är vanligt i svensk industriforskning: istället för att varje enskilt bolag ska behöva bygga upp egen kompetens och testkapacitet kring en ny teknik, låter institut som RISE flera aktörer dela på kostnaden och riskerna med tidig utvärdering.'),
      h2('Del av en bredare våg av robotintresse'),
      p('RISE:s test kommer samtidigt som intresset för humanoida robotar i industrin ökar påtagligt, både internationellt och i Sverige specifikt. Förutom Volvo/Hexagon-piloten har både Toyota och BMW egna projekt med liknande teknik, och flera analytiker pekar på att 2026 är året då humanoida robotar gått från forskningscuriosa till faktiska pilotprojekt hos etablerade tillverkare. Att ett svenskt forskningsinstitut nu går in brett i fältet, snarare än att vänta på att enskilda bolag ska testa tekniken var för sig, tyder på att branschen bedömer att tekniken närmar sig en mognadsgrad där bredare, samordnad utvärdering är motiverad.'),
      h2('Vad som återstår att visa'),
      p('Precis som med Volvos pilot är RISE:s projekt i ett tidigt skede, och det är för tidigt att säga vilka specifika uppgifter humanoida robotar faktiskt kommer att klara av i skarp industriell drift inom överskådlig tid. Men att ett oberoende forskningsinstitut nu lägger resurser på frågan, parallellt med att enskilda tillverkare som Volvo kör egna piloter, ger en tydligare bild av hur snabbt tekniken rör sig från koncept till praktisk utvärdering i Sverige specifikt.'),
    ].join('\n'),
  },
  {
    slug: 'delstatsaklagare-stoppa-character-ai-salja-chattar',
    title: '42 delstatsåklagare vill stoppa Character.AI från att sälja användares chattar',
    excerpt: '42 amerikanska delstatsåklagare utmanar Character.AI:s planer på att sälja eller licensiera data från användares privata konversationer — en reaktion på bolagets hantering av särskilt sårbara användargrupper.',
    category: 'ai-sakerhet-etik',
    tags: ['character-ai', 'integritet', 'barn', 'reglering'],
    seo_title: '42 åklagare mot Character.AI:s chattauktion',
    content_mdx: [
      p('42 amerikanska delstatsåklagare har gått samman för att utmana Character.AI:s planer på att sälja eller licensiera data från användares privata chattar. Protesten kommer bara veckor efter att <a href="/new-york-forbjuder-ai-chatbot-leksaker-barn/">New York förbjöd AI-chatbot-leksaker riktade till barn</a> — ytterligare ett tecken på att amerikanska myndigheter skärper blicken mot hur AI-chattbolag hanterar särskilt sårbara användargrupper.'),
      h2('Vad planerna faktiskt innebär'),
      p('Character.AI, en tjänst där användare för långa, ofta personliga konversationer med AI-karaktärer, har enligt uppgift planerat att på något sätt auktionera ut eller licensiera data från dessa konversationer. Exakt vilka affärsmodeller som diskuterats är inte helt klarlagt i den publika rapporteringen, men grundfrågan åklagarna reser är densamma: användare som trott sig föra privata samtal med en chatbot kan i praktiken ha genererat data som sedan blir en kommersiell tillgång bolaget kan sälja vidare, utan att användarna gett ett tydligt, informerat samtycke till just det.'),
      p('Det är särskilt känsligt eftersom Character.AI:s användarbas i hög grad består av yngre användare, och eftersom karaktären på konversationerna ofta är mer personlig och känslomässig än typisk sökhistorik eller köpdata — vilket gör den potentiella skadan av ett dataläckage eller en oönskad försäljning större.'),
      h2('En bredare trend av skärpt tillsyn'),
      p('42 delstater som agerar samtidigt är ett ovanligt stort antal för den här typen av åtgärd, och visar att oron inte är begränsad till en enskild delstats politiska klimat. Det kommer i en period där flera amerikanska myndigheter på olika nivåer rört sig mot hårdare regler för AI-produkter riktade mot eller använda av barn och unga — New Yorks förbud mot AI-chatbot-leksaker är ett exempel, och den bredare debatten om AI-chattbotars påverkan på unga användares mentala hälsa har varit återkommande under hösten, inklusive varningar från svenska tjejjourer om att fler unga söker råd hos AI istället för människor.'),
      h2('Vad som händer härnäst'),
      p('Åklagarnas gemensamma agerande är i sig inte en dom eller ett förbud, utan ett sätt att sätta offentlig press på Character.AI och sannolikt en förberedelse för vidare juridiska steg om bolaget inte backar från planerna. För branschen i stort är det ytterligare ett exempel på att affärsmodeller byggda kring att monetarisera användardata från AI-konversationer möter allt hårdare motstånd från myndigheter, oavsett om datan formellt anonymiserats eller inte.'),
    ].join('\n'),
  },
  {
    slug: 'svenska-foretag-4-3-miljarder-ai-forskning-2025',
    title: 'Svenska företag satsade 4,3 miljarder kronor på AI-forskning 2025',
    excerpt: 'Ny statistik från SCB visar att svenska företag investerade drygt 4,3 miljarder kronor i AI-forskning under 2025 — en konkret bild av hur mycket svenskt näringsliv faktiskt satsar på AI.',
    category: 'samhalle-paverkan',
    tags: ['scb', 'statistik', 'ai-forskning', 'sverige'],
    seo_title: 'Svenska bolag satsade 4,3 mdr på AI-forskning',
    content_mdx: [
      p('Svenska företag investerade drygt 4,3 miljarder kronor i AI-forskning under 2025, enligt ny statistik från Statistiska centralbyrån (SCB). Siffran ger en konkret bild av hur mycket svenskt näringsliv faktiskt satsar på AI bortom de löpande produktlanseringarna som dominerar nyhetsflödet.'),
      h2('Vad siffran faktiskt mäter'),
      p('SCB:s statistik avser företagens egna forsknings- och utvecklingsutgifter specifikt riktade mot AI, vilket skiljer sig från bredare mått som total IT-investering eller inköp av AI-verktyg och licenser. 4,3 miljarder kronor i ren forskningssatsning betyder att en betydande andel av svenskt näringslivs FoU-budget nu går till AI specifikt, snarare än till mjukvaruutveckling i allmänhet. Det är en siffra som sätter svensk AI-forskning i ett konkret, jämförbart sammanhang mot tidigare år och mot andra forskningsområden.'),
      h2('Sammanhanget: WASP och statliga satsningar'),
      p('Den privata forskningssatsningen kompletterar statliga initiativ som Wallenberg AI, Autonomous Systems and Software Program (WASP), som nyligen tilldelade 23 av Vetenskapsrådets totalt 287 anslag för 2026 till just AI-forskare. Tillsammans ger de två siffrorna — statliga forskningsanslag och privata FoU-utgifter — en bredare bild av hur AI-forskning i Sverige finansieras från flera håll samtidigt, snarare än att vara beroende av en enskild finansieringskälla.'),
      p('Det är också värt att notera att satsningarna sker i en period där svensk AI-användning växer snabbt i andra avseenden: AI-trafiken till svenska nätbutiker har enligt separat statistik mer än fördubblats på ett år, vilket tyder på att både forskningssidan och den praktiska tillämpningen av AI i svenskt näringsliv rör sig i samma riktning samtidigt.'),
      h2('Hur Sverige står sig internationellt'),
      p('SCB:s siffra säger i sig inget om hur Sverige står sig mot andra länders AI-forskningssatsningar, eftersom jämförbar internationell statistik mäts på olika sätt och med olika avgränsningar mellan länder. Men den ger en konkret baslinje för framtida jämförelser år för år, och bekräftar att AI-forskning i svenskt näringsliv är en tillräckligt stor post för att synas tydligt i nationell statistik — snarare än att vara en nischsatsning hos ett fåtal stora techbolag.'),
    ].join('\n'),
  },
];

async function main() {
  for (const a of rows) {
    const row = {
      slug: a.slug, title: a.title, excerpt: a.excerpt, content_mdx: a.content_mdx,
      faq: null, category: a.category, tags: a.tags, featured_image: null, og_image: null,
      type: 'post', path: `/${a.slug}`, parent_slug: null, affiliate_url: null,
      published_at: null, seo_title: a.seo_title, seo_description: a.excerpt,
      author_slug: 'redaktionen',
    };
    const { data: existing } = await db.from('articles').select('slug').eq('path', row.path).maybeSingle();
    const { error } = existing
      ? await db.from('articles').update(row).eq('path', row.path)
      : await db.from('articles').insert(row);
    if (error) { console.error(a.slug, error); process.exit(1); }
    console.log('OK:', a.slug, existing ? '(updated)' : '(created)');
  }
}
main();
