/**
 * Lägger till ALS-detaljen (pivotal-studien gäller specifikt ALS-patienter) i Neuralink-draften
 * innan publicering. Narrow content_mdx-patch.
 *
 *   npx tsx -r dotenv/config scripts/patch-neuralink-als-nov27.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const p = (t: string) => `<p>${t}</p>`;
const h2 = (t: string) => `<h2>${t}</h2>`;

const content_mdx = [
  p('Elon Musks hjärnimplantat-bolag Neuralink har fått godkännande från den amerikanska läkemedelsmyndigheten FDA att genomföra en pivotal-studie specifikt riktad mot patienter med ALS (amyotrofisk lateralskleros) — det avgörande kliniska teststeget som krävs innan ett medicintekniskt implantat kan ansöka om fullt marknadsgodkännande i USA.'),
  h2('Vad en pivotal-studie faktiskt innebär'),
  p('En pivotal-studie är den fas i godkännandeprocessen där ett bredare antal patienter testas under kontrollerade former för att slutgiltigt bevisa säkerhet och effekt, till skillnad från de mindre, tidiga studierna Neuralink redan genomfört på en handfull patienter med sitt hjärn-dator-gränssnitt. Att den nya studien riktas mot just ALS-patienter är logiskt: sjukdomen bryter successivt ner nervcellerna som styr viljestyrda muskler, vilket gör att patienter med tiden förlorar förmågan att tala och röra sig — exakt den typ av svår förlamning Neuralinks implantat är tänkt att kompensera för genom att låta hjärnans egna signaler styra en dator istället för kroppen.'),
  p('Neuralinks implantat, som opereras in i hjärnan och låter användaren styra datorer och andra enheter med tankarna, har redan testats på ett litet antal patienter med förlamning, med rapporterade framsteg kring att kunna styra markörer, skriva och kommunicera via tanken. En pivotal-studie innebär fler patienter, striktare protokoll och mer omfattande uppföljning, och är normalt det sista stora kliniska steget innan ett bolag kan skicka in en fullständig ansökan om marknadsgodkännande (en så kallad PMA, premarket approval, för den här typen av högriskimplantat).'),
  h2('Konkurrensen inom hjärn-dator-gränssnitt'),
  p('Neuralink är inte ensamma i fältet för hjärn-dator-gränssnitt, men har genom Musks profil och bolagets aggressiva kommunikation blivit det mest uppmärksammade namnet i kategorin. Konkurrenter som Synchron arbetar med liknande teknik men en annan kirurgisk approach, där implantatet förs in via blodkärlen istället för genom öppen hjärnkirurgi — ett mindre invasivt alternativ som väckt intresse som ett potentiellt säkrare första steg för patienter, även om Neuralinks approach i teorin ger högre precision i signalupptagningen från hjärnan.'),
  p('Ett FDA-godkännande för pivotal-fas betyder inte att produkten är redo för marknaden — den typen av studier tar ofta år att slutföra, och även efter avslutad studie krävs omfattande granskning av data innan myndigheten kan ge fullt marknadsgodkännande. Men det är ett tydligt kvitto på att myndigheten bedömer de tidigare säkerhetsdata som tillräckligt starka för att gå vidare till nästa, mer omfattande steg i processen — en flaskhals som historiskt gjort myndigheter försiktiga med att godkänna större studier inom neuroteknik.'),
  h2('Vad godkännandet betyder framöver'),
  p('För Neuralink specifikt innebär godkännandet sannolikt också lättare tillgång till kapital och partnerskap, eftersom en pivotal-studie är en tydlig milstolpe som investerare och potentiella samarbetspartners inom sjukvården kan luta sig mot som bevis på att tekniken rör sig i rätt riktning enligt myndigheternas egna kriterier. För ALS-patienter specifikt, en grupp som idag har få behandlingsalternativ mot sjukdomens kommunikationsbortfall, är studien dessutom ett konkret hopp om en teknik som kan återge en del av förmågan att uttrycka sig — oavsett hur lång vägen till ett fullständigt marknadsgodkännande fortfarande är.'),
].join('\n');

async function main() {
  const { error } = await db
    .from('articles')
    .update({ content_mdx })
    .eq('slug', 'neuralink-far-fda-godkannande-pivotal-studie');
  if (error) { console.error(error); process.exit(1); }
  console.log('OK: ALS-detalj tillagd i Neuralink-artikeln.');
}
main();
