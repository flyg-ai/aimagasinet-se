/**
 * Skriver om jensen-huang-tillbaka-politiska-dragkampen-kring-nvidia för att
 * tydligt positionera den som uppföljare till jensen-huang-aterinsatt-som-vd-nvidia
 * (24 nov), inte en upprepning av samma "han är tillbaka"-nyhet. Länkar
 * explicit tillbaka, skär bort det redundanta vd-byte-stycket, leder med det
 * som faktiskt är nytt sedan 24 nov (Vance/DOJ-motsägelser, Megaspeed-
 * utredningen, BIS-exportregler, Trump/ägarandelar).
 *
 *   npx tsx -r dotenv/config scripts/rewrite-huang-followup-nov26.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const p = (t: string) => `<p>${t}</p>`;
const h2 = (t: string) => `<h2>${t}</h2>`;

const title = 'Efter comebacken: dragkampen om Nvidia är långt ifrån över';
const seo_title = 'Dragkampen om Nvidia fortsätter';
const excerpt =
  'Jensen Huang är sedan en vecka tillbaka som vd för Nvidia. Men bolaget är långt ifrån ur blåsväder: motstridiga besked från Vance och justitiedepartementet, antydningar om statliga ägarandelar, en brottsutredning kring leverantörskedjan och nya exportregler — allt samtidigt.';

const content_mdx = [
  p('<a href="/jensen-huang-aterinsatt-som-vd-nvidia/">Vi skrev nyligen om hur Jensen Huang återinsattes som vd för Nvidia</a>, bara dagar efter att styrelsens ordförande sagt att en comeback inte var aktuell. Sedan dess har det inte blivit lugnare kring bolaget — snarare tvärtom. De senaste veckorna har blottat en politisk dragkamp i Washington om vem som egentligen bestämmer över Nvidias framtid, och de inblandade säger inte samma sak.'),
  h2('En regering som inte talar med en röst'),
  p('Vicepresident JD Vance och justitiedepartementet har gett motstridiga besked om vad regeringens utredning mot Nvidia egentligen handlar om och hur den ska landa. Samtidigt har president Trump vid upprepade tillfällen antytt att administrationen överväger att ta ägarandelar i strategiskt viktiga AI-bolag — en linje som redan väckt oro hos investerare, utan att Vita huset bekräftat att Nvidia specifikt är i sikte.'),
  p('Det är den här otydligheten som är den egentliga storyn. Ett bolag av Nvidias storlek — centralt för hela AI-infrastrukturen i USA och resten av världen, och den enskilt viktigaste leverantören av hårdvaran som driver nästan alla stora AI-modeller just nu — borde inte behöva navigera så motsägelsefulla signaler från sin egen regering. Vance säger en sak, DOJ antyder en annan, och Trump pratar om ägarandelar i AI-sektorn i stort utan att någon preciserar om det gäller just det här bolaget. För ett börsnoterat jätteföretag med miljoner aktieägare är den typen av oklarhet i sig ett problem, oavsett hur utredningen slutligen landar — marknader prisar in osäkerhet oberoende av utfall.'),
  h2('Megaspeed-härvan och nya exportregler'),
  p('Till det kommer en parallell, mer konkret härva: en brottsutredning kring Megaspeed, ett bolag kopplat till Nvidias leverantörskedja, som ytterligare bidragit till den instabila bilden kring bolaget under hösten. Detaljerna i den utredningen är fortfarande under uppbyggnad, men att den existerar parallellt med det politiska dragspelet kring ägarskap och tillsyn gör helhetsbilden svårare för utomstående att tolka. Är det en enskild leverantörsfråga, eller en del av en bredare granskning av hela Nvidias affärsmodell? Ingenting i det offentliga materialet ger ett tydligt svar ännu.'),
  p('Som grädde på moset införde amerikanska myndigheter (BIS) under samma period nya exportregler riktade mot fem länder, som ytterligare komplicerar Nvidias internationella affärer. Exportreglerna är i grunden separata från utredningen och ägardiskussionen, men de landar på bolaget samtidigt — vilket gör att Nvidia just nu hanterar tre olika typer av statlig inblandning parallellt: en möjlig utredning, en möjlig ägarfråga, och skärpta exportrestriktioner. Var och en av dem skulle vara stor nog på egen hand.'),
  h2('Vår bedömning'),
  p('Nvidia har de senaste åren blivit en bellwether för hela AI-sektorns värdering. När aktiekursen rör sig kraftigt på nyheter om politisk inblandning, drar det med sig resten av AI-relaterade bolag på börsen — leverantörer, molntjänster och andra hårdvarutillverkare som är beroende av eller konkurrerar med Nvidia. Den sårbarheten gör att vad som händer i det här specifika fallet har betydelse långt bortom ett enskilt bolags styrelserum.'),
  p('Vår bedömning: det här är inte färdigt. Så länge regeringen inte är tydlig om vad den faktiskt vill göra — utreda, reglera, eller ta ägarandelar — kommer osäkerheten kring Nvidia att fortsätta påverka både bolaget och den bredare AI-sektorn, som i hög grad är beroende av Nvidias hårdvara. Det är sällan ett gott tecken när ett lands viktigaste teknikbolag hanteras med den här graden av inkonsekvens från sin egen regering, oavsett vilken politisk linje man själv föredrar i sakfrågan.'),
].join('\n');

async function main() {
  const { error } = await db
    .from('articles')
    .update({ title, seo_title, excerpt, seo_description: excerpt, content_mdx })
    .eq('slug', 'jensen-huang-tillbaka-politiska-dragkampen-kring-nvidia');
  if (error) { console.error(error); process.exit(1); }
  console.log('OK: artikel omskriven som tydlig uppföljare, länkad till 24 nov-artikeln.');
}
main();
