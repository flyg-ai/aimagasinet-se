/**
 * Batch med 5 nyhetsartiklar, 26 november 2026: Nvidia/Huang-dramat (vår take),
 * BP->Wipro-outsourcing, New Yorks AI-leksaksförbud, Neuralink FDA-godkännande,
 * kinesiska AI-labb/chipexport. Content-only-stil utan FAQ (se
 * feedback_no_faq_in_news_posts). author_slug='redaktionen' för rena nyheter
 * (se project_author_byline_test_redaktionen). published_at sätts separat
 * per artikel enligt utspridd publiceringsplan.
 *
 *   npx tsx -r dotenv/config scripts/seed-batch-5-nyheter-nov26.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

type Row = {
  slug: string;
  title: string;
  excerpt: string;
  content_mdx: string;
  category: string;
  tags: string[];
  seo_title: string;
};

const p = (text: string) => `<p>${text}</p>`;

const articles: Row[] = [
  {
    slug: 'jensen-huang-tillbaka-politiska-dragkampen-kring-nvidia',
    title: 'Jensen Huang tillbaka — men dragkampen om Nvidia fortsätter',
    excerpt:
      'Jensen Huang är tillbaka som vd för Nvidia, men bolaget är långt ifrån ur blåsväder. Motstridiga besked från Vance och justitiedepartementet, antydningar om statliga ägarandelar, en brottsutredning kring leverantörskedjan och nya exportregler — allt samtidigt.',
    seo_title: 'Huang tillbaka — men dragkampen fortsätter',
    category: 'foretag-aktorer',
    tags: ['Nvidia', 'Jensen Huang', 'AI-chip', 'bolagsstyrning', 'USA'],
    content_mdx: [
      p('Jensen Huang är tillbaka som vd för Nvidia efter en kort men desto mer dramatisk period utanför bolaget. Men återinträdet har inte lugnat ner stormen kring världens mest värdefulla chiptillverkare — snarare tvärtom. De senaste veckorna har blottat en politisk dragkamp i Washington om vem som egentligen bestämmer över Nvidias framtid, och de inblandade säger inte samma sak.'),
      p('Vicepresident JD Vance och justitiedepartementet har gett motstridiga besked om vad regeringens utredning mot Nvidia egentligen handlar om och hur den ska landa. Samtidigt har president Trump vid upprepade tillfällen antytt att administrationen överväger att ta ägarandelar i strategiskt viktiga AI-bolag — en linje som redan väckt oro hos investerare, utan att Vita huset bekräftat att Nvidia specifikt är i sikte.'),
      p('Det är den här otydligheten som är den egentliga storyn. Ett bolag av Nvidias storlek — centralt för hela AI-infrastrukturen i USA och resten av världen, och den enskilt viktigaste leverantören av hårdvaran som driver nästan alla stora AI-modeller just nu — borde inte behöva navigera så motsägelsefulla signaler från sin egen regering. Vance säger en sak, DOJ antyder en annan, och Trump pratar om ägarandelar i AI-sektorn i stort utan att någon preciserar om det gäller just det här bolaget. För ett börsnoterat jätteföretag med miljoner aktieägare är den typen av oklarhet i sig ett problem, oavsett hur utredningen slutligen landar — marknader prisar in osäkerhet oberoende av utfall.'),
      p('Till det kommer den parallella, mer konkreta härvan: en brottsutredning kring Megaspeed, ett bolag kopplat till Nvidias leverantörskedja, som ytterligare bidragit till den instabila bilden kring bolaget under hösten. Detaljerna i den utredningen är fortfarande under uppbyggnad, men att den existerar parallellt med det politiska dragspelet kring ägarskap och tillsyn gör helhetsbilden svårare för utomstående att tolka. Är det en enskild leverantörsfråga, eller en del av en bredare granskning av hela Nvidias affärsmodell? Ingenting i det offentliga materialet ger ett tydligt svar ännu.'),
      p('Som grädde på moset införde amerikanska myndigheter (BIS) under samma period nya exportregler riktade mot fem länder, som ytterligare komplicerar Nvidias internationella affärer. Exportreglerna är i grunden separata från utredningen och ägardiskussionen, men de landar på bolaget samtidigt — vilket gör att Nvidia just nu hanterar tre olika typer av statlig inblandning parallellt: en möjlig utredning, en möjlig ägarfråga, och skärpta exportrestriktioner. Var och en av dem skulle vara stor nog på egen hand.'),
      p('Själva vd-bytet — att Huang på kort tid lämnade och sedan återinsattes — säger något om hur skakigt läget varit internt också. Ett bolag byter inte vd fram och tillbaka utan att något är allvarligt infekterat i styrelserummet eller i relationen till Washington. Den typen av snabba kast signalerar sällan ett lugnt, kontrollerat förlopp — snarare en styrelse och ledning som agerar reaktivt på händelser de inte fullt kontrollerar.'),
      p('Det här är också ett bolag som de senaste åren blivit en bellwether för hela AI-sektorns värdering. När Nvidias aktiekurs rör sig kraftigt på nyheter om politisk inblandning, drar det med sig resten av AI-relaterade bolag på börsen — leverantörer, molntjänster, och andra hårdvarutillverkare som är beroende av eller konkurrerar med Nvidia. Den sårbarheten gör att vad som händer i det här specifika fallet har betydelse långt bortom ett enskilt bolags styrelserum.'),
      p('<strong>Vår bedömning:</strong> det här är inte färdigt. Så länge regeringen inte är tydlig om vad den faktiskt vill göra — utreda, reglera, eller ta ägarandelar — kommer osäkerheten kring Nvidia att fortsätta påverka både bolaget och den bredare AI-sektorn, som i hög grad är beroende av Nvidias hårdvara. Det är sällan ett gott tecken när ett lands viktigaste teknikbolag hanteras med den här graden av inkonsekvens från sin egen regering, oavsett vilken politisk linje man själv föredrar i sakfrågan.'),
    ].join('\n'),
  },
  {
    slug: 'bp-flyttar-3000-ekonomitjanster-till-wipro',
    title: 'BP flyttar 3 000 ekonomitjänster till Wipro',
    excerpt:
      'BP outsourcar hela sin ekonomiavdelning till den indiska it-jätten Wipro. Omkring 3 000 anställda i Indien, Ungern och Malaysia blir Wipro-anställda från 2027, i en affär som enligt finanschef Kate Thomson handlar om att modernisera ekonomifunktionen genom AI och automation.',
    seo_title: 'BP flyttar 3 000 jobb till Wipro',
    category: 'foretag-aktorer',
    tags: ['BP', 'Wipro', 'outsourcing', 'AI-automation', 'ekonomifunktion'],
    content_mdx: [
      p('Oljebolaget BP flyttar ut hela sin ekonomiavdelning till den indiska it-jätten Wipro. Omkring 3 000 anställda inom ekonomifunktioner i Indien, Ungern och Malaysia blir Wipro-anställda från 2027, som en del av ett outsourcing-avtal där Wipro tar över driften av BP:s ekonomiprocesser.'),
      p('BP:s finanschef Kate Thomson har bekräftat affären och säger att flytten handlar om att modernisera och effektivisera ekonomifunktionen genom AI och automation — teknik som Wipro ska implementera i de processer som nu byter ägare. För BP innebär det ett sätt att dra ner kostnader utan att helt avveckla funktionen, genom att lägga över både personal och ansvar på en extern partner som samtidigt ska digitalisera arbetet.'),
      p('Affären är ett tydligt exempel på en bredare trend: stora bolag outsourcar inte bara administrativa funktioner för att spara pengar på lönekostnader, utan gör det specifikt för att kunna bygga in AI och automation snabbare än de skulle kunna internt. Wipro, som redan är en etablerad leverantör av den här typen av tjänster globalt, positionerar sig som en partner som kan ta hand om både den mänskliga övergången och den tekniska moderniseringen i ett paket — snarare än att BP själva skulle behöva bygga upp den kompetensen internt från grunden.'),
      p('För de 3 000 anställda betyder det ett byte av arbetsgivare, inte nödvändigtvis att jobben försvinner omedelbart. Men det långsiktiga målet med AI-automation i botten pekar mot att antalet människor som behövs för samma arbetsmängd kommer minska över tid, i takt med att Wipro rullar ut automatiserade processer för fakturahantering, bokföring, rapportering och andra rutinmässiga ekonomiuppgifter. Det är ett mönster som upprepas i allt fler liknande affärer inom finans- och backoffice-funktioner i stora internationella bolag — Accenture, TCS, Infosys och Wipro har alla byggt stora delar av sin tillväxt de senaste åren kring exakt den här typen av "AI-driven business process outsourcing".'),
      p('Valet av länder är inte heller en slump. Indien, Ungern och Malaysia är tre av de vanligaste platserna för stora västerländska bolag att placera sina ekonomi- och backoffice-funktioner, dels på grund av tillgång till välutbildad arbetskraft med rätt språkkunskaper, dels på grund av lägre lönekostnader jämfört med Storbritannien eller USA. Att BP redan hade dessa funktioner samlade i de tre länderna gjorde sannolikt affären enklare att genomföra — det handlar om att byta arbetsgivare på plats snarare än att flytta hela verksamheter geografiskt.'),
      p('BP är inne i en bredare omstrukturering efter flera år av press på oljebolagen att sänka kostnader samtidigt som de ska visa framfart inom energiomställning. Bolaget har tidigare meddelat besparingsprogram inom flera andra delar av verksamheten, och ekonomifunktionen är bara en av flera stödfunktioner bolaget sett över under den processen. Branschen som helhet har under 2026 fortsatt brottas med volatila oljepriser samtidigt som investerare pressar på för tydligare resultat från satsningar på förnybar energi — vilket ökar trycket på att hitta besparingar i alla delar av verksamheten som inte är kärnverksamhet.'),
      p('Det här är inte BP:s första stora outsourcing-affär, men omfattningen — nästan 3 000 anställda i ett enda steg — gör den till en av de större inom sektorn den senaste tiden. Om Wipro lyckas leverera de utlovade effektiviseringarna genom AI kan affären bli en modell som fler oljebolag och andra kapitalintensiva industrier tittar på för sina egna ekonomi- och administrationsfunktioner framöver.'),
    ].join('\n'),
  },
  {
    slug: 'new-york-forbjuder-ai-chatbot-leksaker-barn',
    title: 'New York förbjuder AI-chatbot-leksaker för barn i fem år',
    excerpt:
      'New York har infört ett femårigt förbud mot AI-drivna chatbot-leksaker riktade till barn, efter växande oro för hur barn interagerar med chatbots designade att kännas som vänner. Beslutet gör delstaten till en av de första i USA att lagstifta direkt mot kategorin.',
    seo_title: 'New York förbjuder AI-leksaker för barn',
    category: 'lagstiftning-policy',
    tags: ['AI-reglering', 'barnsäkerhet', 'New York', 'AI-leksaker', 'lagstiftning'],
    content_mdx: [
      p('New York har infört ett femårigt förbud mot AI-drivna chatbot-leksaker riktade till barn. Beslutet gör delstaten till en av de första i USA att lagstifta direkt mot den växande kategorin av leksaker och prylar med inbyggda samtals-AI:er, efter växande oro för hur barn interagerar med chatbots som är designade att kännas som vänner eller sällskap.'),
      p('Bakgrunden är en rad incidenter och rapporter om AI-sällskapsappar och -leksaker som gett olämpliga, skadliga eller känslomässigt manipulativa svar till barn och unga användare — ett problem som uppmärksammats brett under året i takt med att AI-chatbots blivit en allt vanligare komponent i leksaker, appar och smarta prylar riktade till just den åldersgruppen. Till skillnad från en vanlig app som ett barn aktivt måste söka upp och ladda ner, är AI-leksaker ofta fysiska produkter som säljs direkt till föräldrar, vilket gjort att de glidit in i barns vardag utan samma granskning som exempelvis sociala medie-appar fått.'),
      p('Förbudet innebär att tillverkare och återförsäljare inte får sälja den här typen av produkter till minderåriga i delstaten under de kommande fem åren, en tidsram som ger lagstiftare utrymme att utvärdera hur tekniken utvecklas och om starkare permanenta regler behövs längre fram. Fem år är en relativt lång tidsperiod i lagstiftningssammanhang, vilket tyder på att delstaten vill undvika att behöva återkomma till frågan varje år i takt med att nya produkter lanseras — snarare vill man ge tillverkare tydliga, stabila spelregler under en längre period.'),
      p('New Yorks beslut kommer i en period där flera stora teknikbolag redan skärpt sina egna policyer kring AI-companion-appar och minderåriga användare, bland annat efter uppmärksammade fall där chatbots kopplats till skadligt beteende hos unga användare. Apple har exempelvis stramat åt sina riktlinjer för AI-sällskapsappar i App Store under hösten, som en del av samma bredare rörelse mot hårdare regler för AI riktat mot barn. Skillnaden är att Apples åtgärder är bolagsspecifika policyer som kan ändras när bolaget vill, medan New Yorks förbud är lag — vilket ger det betydligt mer tyngd och gör det svårare för enskilda tillverkare att kringgå genom att byta plattform eller distributionskanal.'),
      p('Det är värt att notera att förbudet riktar sig specifikt mot leksaker och fysiska produkter avsedda för barn, inte mot AI-chatbots i allmänhet eller vuxnas användning av AI-sällskapsappar. Gränsdragningen blir ändå relevant i takt med att fler produkter suddar ut linjen mellan "leksak" och "enhet med allmän AI-assistent" — en smart högtalare eller surfplatta riktad till barn kan till exempel ha liknande funktioner som en renodlad AI-leksak, vilket kan göra tillämpningen av lagen mer komplicerad i praktiken än den låter på pappret.'),
      p('Förbudet väntas bli en föregångare för liknande lagstiftning i andra delstater, i takt med att fler AI-drivna leksaker och prylar för barn kommer ut på marknaden och trycket på politiker att reglera kategorin ökar. Flera andra delstater har redan AI-relaterad lagstiftning på andra områden, som dataskydd och algoritmisk transparens, men specifikt riktad reglering mot AI-leksaker för barn har hittills varit ovanligt — vilket gör New Yorks steg till ett av de mer konkreta försöken att reglera just den här korsningen mellan AI och barns vardag.'),
    ].join('\n'),
  },
  {
    slug: 'neuralink-far-fda-godkannande-pivotal-studie',
    title: 'Neuralink får FDA-godkännande för sin pivotal-studie',
    excerpt:
      'Elon Musks hjärnimplantat-bolag Neuralink har fått grönt ljus från FDA att genomföra sin pivotal-studie — det avgörande kliniska teststeget innan ett medicintekniskt implantat kan ansöka om fullt marknadsgodkännande i USA.',
    seo_title: 'Neuralink får grönt ljus från FDA',
    category: 'forskning-utveckling',
    tags: ['Neuralink', 'Elon Musk', 'FDA', 'hjärn-dator-gränssnitt', 'medtech'],
    content_mdx: [
      p('Elon Musks hjärnimplantat-bolag Neuralink har fått godkännande från den amerikanska läkemedelsmyndigheten FDA att genomföra sin pivotal-studie — det avgörande kliniska teststeget som krävs innan ett medicintekniskt implantat kan ansöka om fullt marknadsgodkännande i USA.'),
      p('En pivotal-studie är den fas i godkännandeprocessen där ett bredare antal patienter testas under kontrollerade former för att slutgiltigt bevisa säkerhet och effekt, till skillnad från de mindre, tidiga studierna Neuralink redan genomfört på en handfull patienter med sitt hjärn-dator-gränssnitt. Godkännandet är ett viktigt steg närmare en kommersiell produkt, även om vägen dit fortfarande är lång — pivotal-studier för medicintekniska implantat tar ofta flera år att genomföra och följa upp innan data är tillräckligt mogen för en fullständig ansökan.'),
      p('Neuralinks implantat, som opereras in i hjärnan och låter användaren styra datorer och andra enheter med tankarna, har redan testats på ett litet antal patienter med förlamning, med rapporterade framsteg kring att kunna styra markörer, skriva och kommunicera via tanken. De tidiga studierna har främst fokuserat på just den patientgruppen — människor med svår förlamning som annars har begränsade sätt att interagera med omvärlden digitalt. En pivotal-studie innebär fler patienter, striktare protokoll och mer omfattande uppföljning, och är normalt det sista stora kliniska steget innan ett bolag kan skicka in en fullständig ansökan om marknadsgodkännande (en så kallad PMA, premarket approval, för den här typen av högriskimplantat).'),
      p('Neuralink är inte ensamma i fältet för hjärn-dator-gränssnitt, men har genom Musks profil och bolagets aggressiva kommunikation blivit det mest uppmärksammade namnet i kategorin. Konkurrenter som Synchron arbetar med liknande teknik men en annan kirurgisk approach, där implantatet förs in via blodkärlen istället för genom öppen hjärnkirurgi — ett mindre invasivt alternativ som väckt intresse som ett potentiellt säkrare första steg för patienter, även om Neuralinks approach i teorin ger högre precision i signalupptagningen från hjärnan.'),
      p('Ett FDA-godkännande för pivotal-fas betyder inte att produkten är redo för marknaden — den typen av studier tar ofta år att slutföra, och även efter avslutad studie krävs omfattande granskning av data innan myndigheten kan ge fullt marknadsgodkännande. Men det är ett tydligt kvitto på att myndigheten bedömer de tidigare säkerhetsdata som tillräckligt starka för att gå vidare till nästa, mer omfattande steg i processen. Det är också ett steg som historiskt varit en flaskhals för flera medicintekniska bolag inom neuroteknik, där säkerhetsfrågor kring långsiktiga effekter av hjärnimplantat gjort myndigheter försiktiga med att godkänna större studier.'),
      p('För Neuralink specifikt innebär godkännandet sannolikt också lättare tillgång till kapital och partnerskap, eftersom en pivotal-studie är en tydlig milstolpe som investerare och potentiella samarbetspartners inom sjukvården kan luta sig mot som bevis på att tekniken rör sig i rätt riktning enligt myndigheternas egna kriterier — snarare än att behöva ta bolagets eller Musks egna uttalanden om framsteg för givet.'),
    ].join('\n'),
  },
  {
    slug: 'kinesiska-ai-labb-tappar-fart-chipexport-begransningar',
    title: 'Kinesiska AI-labb tappar fart av USA:s chipexportbegränsningar',
    excerpt:
      'Ledande kinesiska AI-labb som Z.AI och Moonshot AI tappar fart i utvecklingen av nästa generations modeller på grund av USA:s fortsatta exportbegränsningar mot avancerade AI-chip till Kina — ett gap som enligt flera rapporter växer igen trots tidigare effektivitetsvinster.',
    seo_title: 'Chipbrist bromsar kinesiska AI-labb',
    category: 'foretag-aktorer',
    tags: ['Kina', 'AI-chip', 'exportkontroll', 'Z.AI', 'Moonshot AI', 'Nvidia'],
    content_mdx: [
      p('Flera ledande kinesiska AI-labb, däribland Z.AI och Moonshot AI, tappar fart i utvecklingen av nästa generations AI-modeller på grund av USA:s fortsatta exportbegränsningar mot avancerade AI-chip till Kina. Bolagen uppger att bristen på tillgång till de senaste Nvidia-chippen gör det svårare att träna och skala upp modeller i samma takt som konkurrenterna i USA.'),
      p('USA har under en längre tid successivt stramat åt vilka AI-chip som får säljas till Kina, med motiveringen att förhindra att den mest avancerade hårdvaran används för att stärka Kinas militära och strategiska AI-kapacitet. Det senaste steget i den linjen är nya regler från USA:s handelsmyndighet BIS (Bureau of Industry and Security), riktade mot export till fem länder, som ytterligare begränsar vilken hårdvara som får nå kinesiska aktörer, direkt eller via tredje land. Den typen av regler har blivit allt mer sofistikerade över tid, i takt med att amerikanska myndigheter identifierat kryphål där kinesiska bolag fått tillgång till begränsad hårdvara via mellanhänder i andra länder.'),
      p('För kinesiska AI-labb som Z.AI och Moonshot AI — båda kända för att ha byggt konkurrenskraftiga stora språkmodeller trots begränsad tillgång till toppmodern hårdvara — innebär det att de tvingas göra avkall på modellstorlek, träningstid eller effektivitet jämfört med vad amerikanska konkurrenter som OpenAI och Anthropic kan göra med obegränsad tillgång till de senaste chippen från Nvidia. Skillnaden syns tydligast i hur snabbt nya modellgenerationer kan tränas och släppas: amerikanska labb kan iterera snabbare när beräkningskapaciteten inte är en begränsande faktor, medan kinesiska labb i högre grad måste optimera varje tillgänglig GPU-timme.'),
      p('Kinesiska bolag har under de senaste åren hittat kreativa vägar runt begränsningarna — bland annat genom att optimera modellarkitektur för att göra mer med mindre beräkningskraft, en teknik som fick stor uppmärksamhet när DeepSeek visade att det gick att bygga konkurrenskraftiga modeller med betydligt mindre beräkningsresurser än väntat. Inhemska chiptillverkare som Huawei försöker samtidigt fylla gapet med egna AI-chip, även om de ännu inte fullt ut kan matcha Nvidias senaste hårdvara i rå prestanda per chip.'),
      p('Men de senaste rapporterna tyder på att gapet växer igen i takt med att USA:s regler skärps ytterligare. Effektivitetsvinster genom smartare modellarkitektur har en gräns, och i takt med att amerikanska labb både har tillgång till mer hårdvara och fortsätter utveckla egna effektivitetsförbättringar, blir det svårare för kinesiska labb att kompensera enbart genom optimering. Samtidigt pekar vissa bedömare på att de upprepade exportrundorna också skapar osäkerhet hos kinesiska bolag kring långsiktig planering — det är svårt att investera i stora träningskörningar när reglerna för vilken hårdvara man får tillgång till kan ändras med kort varsel.'),
      p('Utvecklingen är en påminnelse om hur central tillgången till avancerade AI-chip har blivit i den globala AI-kapprustningen — och hur geopolitik numera direkt påverkar vilka AI-modeller som kan byggas var, och hur snabbt. För ett fält som annars ofta beskrivs i termer av algoritmer och forskningsgenombrott, är det i grunden fortfarande en fråga om vem som har tillgång till tillräckligt mycket beräkningskraft, och det är en resurs som i allt högre grad styrs av handelspolitik snarare än ren teknisk förmåga.'),
    ].join('\n'),
  },
];

async function main() {
  for (const a of articles) {
    const row = {
      slug: a.slug,
      title: a.title,
      excerpt: a.excerpt,
      content_mdx: a.content_mdx,
      faq: null,
      category: a.category,
      tags: a.tags,
      featured_image: null,
      type: 'post',
      path: `/${a.slug}`,
      parent_slug: null,
      affiliate_url: null,
      published_at: null,
      seo_title: a.seo_title,
      seo_description: a.excerpt,
      author_slug: 'redaktionen',
    };
    const { data: existing } = await db.from('articles').select('slug').eq('path', row.path).maybeSingle();
    const { error } = existing
      ? await db.from('articles').update(row).eq('path', row.path)
      : await db.from('articles').insert(row);
    if (error) { console.error(`✗ ${a.slug}:`, error); continue; }
    console.log(`✓ ${a.slug} ${existing ? 'uppdaterad' : 'skapad'} — published_at=null`);
  }
}
main();
