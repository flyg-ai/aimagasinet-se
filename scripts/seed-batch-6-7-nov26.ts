/**
 * Seedar draft-6 (Volvo-robotar) och draft-7 (key man risk) som utkast
 * (published_at: null, featured_image: null — bild + godkännande innan publish).
 *
 *   npx tsx -r dotenv/config scripts/seed-batch-6-7-nov26.ts dotenv_config_path=.env.local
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
    slug: 'volvo-tranar-humanoida-robotar-fabriksjobb-samtidigt-2500-forsvinner',
    title: 'Volvo tränar humanoida robotar för fabriksjobb — samtidigt som 2 500 tjänster försvinner',
    excerpt: 'Volvo testar en svensktillverkad humanoid robot i en fabrikspilot i Belgien, samtidigt som bolaget drar ner 2 500 tjänster efter ett svagt kvartal. Två separata processer, men med samma bakgrund: en bilindustri under press.',
    category: 'foretag-aktorer',
    tags: ['volvo', 'robotar', 'automation', 'jobb', 'fordonsindustri'],
    seo_title: 'Volvo tränar robotar, 2 500 jobb försvinner',
    content_mdx: [
      p('Volvo testar just nu humanoida robotar i en fabrikspilot i Gent, Belgien — samtidigt som bolaget meddelat att 2 500 tjänster försvinner efter ett svagt tredje kvartal. De två nyheterna har dykt upp nästan samtidigt, men det är viktigt att skilja dem åt: det är inte robotarna som tar jobben denna gång.'),
      h2('Roboten är svensktillverkad'),
      p('Roboten som testas är AEON, utvecklad av det svenska teknikbolaget Hexagon. Piloten i Gent handlar om att undersöka om humanoida robotar kan klara enklare, repetitiva uppgifter på fabriksgolvet — materialhantering, komponentplock och liknande moment som länge skötts av människor eller traditionella industrirobotar fastmonterade vid en station. Till skillnad från äldre industrirobotar är AEON tänkt att kunna röra sig fritt i samma utrymmen som människor och anpassa sig till uppgifter utan omfattande omprogrammering.'),
      p('Det här är fortfarande ett pilotprojekt, inte en utrullning. Volvo har inte meddelat någon tidsplan för när eller om humanoida robotar skulle bli en del av den ordinarie produktionen i större skala.'),
      h2('2 500 jobb försvinner — men av andra skäl'),
      p('Samtidigt meddelade Volvo att 2 500 tjänster dras ner, en åtgärd vd Håkan Samuelsson beskrev som en reaktion på "en stor besvikelse" i det tredje kvartalets resultat. Nedskärningen är kopplad till finansiell press — svagare försäljning och marginaler — inte till robotpiloten i Gent. Det är lätt att läsa in ett direkt orsakssamband mellan de två nyheterna eftersom de kommer så nära varandra i tid, men Volvo har inte presenterat dem som kopplade, och piloten är i en alldeles för tidig fas för att ensam förklara en nedskärning av den storleken.'),
      h2('Del av ett bredare mönster i bilindustrin'),
      p('Det som är sant är att Volvo inte är ensamma om att utvärdera humanoida robotar i produktionen. Både Toyota och BMW har egna pilotprojekt med liknande teknik i sina fabriker, och trenden pekar mot att fler biltillverkare testar robotar för uppgifter som traditionellt krävt mänsklig flexibilitet snarare än ren repetition. Det gör Volvos pilot till en del av en bredare rörelse i branschen snarare än ett enskilt svenskt experiment — och en rörelse värd att följa, eftersom det är just den typen av flexibla, människolika robotar som på sikt skulle kunna påverka hur fabriksjobb ser ut, oavsett vad som ligger bakom just den här höstens nedskärningar.'),
    ].join('\n'),
  },
  {
    slug: 'vd-beroendet-i-ai-jattarna-key-man-risk',
    title: 'Härskar en handfull personer över AI-utvecklingen? Om vd-beroendet i AI-jättarna',
    excerpt: 'Nvidia hamnade på S&P:s bevakningslista med en ovanlig motivering: risken kopplad till en enskild person. Samma mönster syns hos Anthropic, OpenAI och Musk-bolagen — och säger något om hur AI-branschens värde faktiskt är uppbyggt.',
    category: 'samhalle-paverkan',
    tags: ['nvidia', 'jensen-huang', 'openai', 'anthropic', 'key-man-risk'],
    seo_title: 'Key man risk — AI-jättarnas vd-beroende',
    content_mdx: [
      p('När kreditvärderingsinstitutet S&P Global nyligen satte Nvidia på sin bevakningslista för en möjlig nedgradering, var motiveringen ovanlig för ett bolag av Nvidias storlek: inte produkter, inte konkurrens, inte balansräkning — utan risken kopplad till en enskild person. "Key man risk", som det heter i finansjargong: risken att ett bolags värde är så tätt sammanflätat med en specifik individ att dennes frånvaro, misstag eller politiska exponering i sig blir en materiell risk för aktieägarna.'),
      p('Det är en befogad fråga att ställa om Nvidia efter höstens turbulens kring Jensen Huang. Men den är minst lika befogad att ställa om stora delar av resten av AI-branschen — en bransch som i högre grad än de flesta andra teknikfält byggts kring en handfull namngivna, mytomspunna grundarfigurer.'),
      h2('Nvidia: när styrelsen inte kan säga nej'),
      p('Huang-sagan är det tydligaste exemplet just nu. Han avgick i november efter uppgifter om en otrohetsaffär kopplad till misstänkt kinesiskt spioneri, kom tillbaka mindre än två veckor senare efter att styrelsens egen ordförande offentligt sagt att en comeback inte var aktuell, och sitter nu kvar mitt i en politisk dragkamp där vicepresident Vance och justitiedepartementet ger motstridiga besked om vad som faktiskt utreds. Samtidigt pekar flera bedömare på att Huang personligen förhandlat fram centrala delar av Nvidias Kina-affär med Trump-administrationen — vilket betyder att när han var borta från posten, även om bara i två veckor, försvann också den politiska relation som en betydande del av bolagets internationella affärer vilat på.'),
      p('Det säger något väsentligt om var den verkliga makten i ett sådant bolag faktiskt sitter. En styrelse är formellt satt att kunna agera oberoende av en enskild vd, inklusive att ersätta hen vid behov. Men när styrelsen inom mindre än två veckor tvingas backa helt från ett eget, offentligt uttalat beslut, är det ett tecken på att det operativa och politiska priset av att vara utan just den personen bedömdes som större än priset av att offentligt göra en helomvändning. Det är en svår position för en styrelse att hamna i — och en ännu svårare fråga att besvara: vad är egentligen planen om den personen en dag verkligen inte kan återvända?'),
      h2('Anthropic, OpenAI och Musk-bolagen'),
      p('Nvidia är inget isolerat fall. Anthropic är i allt väsentligt fortfarande förknippat med Dario Amodei på ett sätt som få storbolag är med sin vd — hans uttalanden om AI-säkerhet, mänsklig kontroll och bolagets forskningsriktning fungerar i praktiken som bolagets officiella hållning i realtid, vilket nyligen syntes när han offentligt fick gå i svaromål mot anklagelser om att AI-labb "överlämnar mänsklig kontroll till AI". Det är knappast en kritik som skulle riktas mot en vd i en mogen, institutionaliserad organisation på samma personliga sätt.'),
      p('OpenAI har sedan Sam Altmans korta avsked och återkomst 2023 varit skolboksexemplet på fenomenet: en styrelse som försökte agera självständigt, en organisation som i praktiken vägrade fungera utan honom, och ett återinträde som visade var den faktiska makten låg — hos grundaren, inte hos styrelsen som formellt var satt att utöva tillsyn över honom.'),
      p('Elon Musk representerar en tredje variant: samma person som enskild, dominerande grundarfigur över flera samtidiga AI- och deep-tech-bolag — xAI, Neuralink, och i förlängningen Tesla och SpaceX:s egna AI-satsningar. Där Nvidia, Anthropic och OpenAI i alla fall formellt har separata styrelser och ledningsgrupper att luta sig mot om grundaren skulle försvinna, är Musk-sfären ett extremfall där en enskild persons tid, uppmärksamhet och hälsa är en direkt, delad resurs mellan flera av världens mest kapitalintensiva teknikprojekt samtidigt.'),
      h2('Varför just AI-branschen är särskilt sårbar'),
      p('Det finns en strukturell anledning till att det här fenomenet är mer uttalat i AI-branschen än i exempelvis traditionell industri eller konsumentteknik. AI-bolagens värde bygger i ovanligt hög grad på förtroende — från investerare, från myndigheter, och från allmänheten — snarare än på enbart mätbara produktegenskaper. Ett AI-bolags "säkerhetskultur", dess relation till tillsynsmyndigheter, och dess förmåga att övertyga marknaden om att den faktiskt kan kontrollera sin egen teknik, är i stor utsträckning personifierad genom en enskild, namngiven ledare vars trovärdighet fungerar som en informell garanti.'),
      p('Analytiker som följt Nvidia-sagan har pekat på exakt den dynamiken: den egentliga risken sägs inte vara efterfrågan på beräkningskraft, som enligt flera bedömningar är uthyrd flera år framåt oavsett vem som sitter i vd-stolen. Den egentliga risken är att Nvidias roll som informell finansieringsmotor bakom stora delar av branschens AI-infrastrukturaffärer i praktiken byggts kring en enskild persons relationer och trovärdighet snarare än institutionella strukturer — vilket gör hela upplägget sårbart när den personen plötsligt försvinner, även tillfälligt.'),
      h2('Kreditanalytikerna har redan svarat'),
      p('Det är lätt att avfärda key man risk som ett abstrakt finansbegrepp som mest existerar i kreditanalytikers kalkylark. Men det som hänt kring Nvidia den här hösten visar konkret vad det betyder i praktiken: ett av världens mest värdefulla bolag, centralt för hela den globala AI-infrastrukturen, vars kortsiktiga öde i hög grad avgörs av en enskild människas privatliv, politiska relationer och personliga hälsa — snarare än av produkter, konkurrenskraft eller finansiell styrka. Att S&P faktiskt satte bolaget på bevakningslista av just det skälet är i praktiken ett kvitto på att frågan redan är besvarad, åtminstone av marknadens egna voktare.'),
      p('Det som återstår är inte om fenomenet är ett problem, utan om något av bolagen faktiskt har en trovärdig plan B — eller om hela branschens stabilitet i grunden vilar på att en handfull specifika människor förblir tillgängliga, samarbetsvilliga och politiskt oproblematiska. Så länge det svaret förblir oklart kommer AI-branschens värdering att fortsätta vara märkbart känsligare för enskilda människors privatliv än de flesta investerare verkar ha räknat med.'),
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
