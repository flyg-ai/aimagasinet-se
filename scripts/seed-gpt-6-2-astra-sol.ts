/**
 * Nyhetsartikel: GPT-6.2 Astra & Sol — vad som är nytt, skillnaderna mellan
 * modellerna, och hur mottagandet sett ut en vecka efter lansering (inte en
 * ren produktnyhet, utan "lanseringen möter verkligheten").
 * published_at=null — väntar på granskning + bild.
 *
 *   npx tsx -r dotenv/config scripts/seed-gpt-6-2-astra-sol.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const title = 'GPT-6.2 Astra och Sol: skillnaderna, vad som är nytt — och vad mottagandet visat en vecka senare';
const excerpt =
  'OpenAI släppte GPT-6.2 Astra och Sol den 17 november. En vecka senare är bilden mer nyanserad än lanseringsmaterialet: Astra är starkare på svåra uppgifter men dyrare och långsammare, Sol är det nya standardvalet för de flesta — och Anthropics Claude Fable 5.2 leder fortfarande oberoende benchmarks.';

const REL = 'nofollow noopener noreferrer';

const content_mdx = `<p>OpenAI <a href="https://openai.com/index/introducing-gpt-6-2-astra-sol" rel="${REL}">släppte den 17 november 2026</a> två nya modeller: <strong>GPT-6.2 Astra</strong>, bolagets nya toppmodell för svårt professionellt och vetenskapligt arbete, och <strong>GPT-6.2 Sol</strong>, en billigare vardagsmodell. En vecka senare har den första vågen av oberoende tester och användarreaktioner hunnit komma in — och bilden är mer splittrad än lanseringsmaterialet antydde.</p>

<h2>Vad som är nytt</h2>
<p>Båda modellerna är byggda för att lösa uppgifter med färre output-tokens än sina föregångare, vilket OpenAI framhåller som den stora förbättringen snarare än rå kapacitet. Astra är bolagets nya flaggskepp för komplexa uppgifter inom kodning, forskning och professionellt arbete. Sol är tänkt som standardmodellen för vardagsbruk — snabbare och betydligt billigare.</p>
<p>Ett säkerhetsmässigt notabelt besked följde med lanseringen: OpenAI klassar Astra som den första modell bolaget släpper externt som uppfyller den "höga" tröskeln för AI-självförbättring enligt sitt eget Preparedness Framework. Båda modellerna klassas också som "kritiska" på cybersäkerhetströskeln. Det är en gradvis skärpning av vilka varningsetiketter OpenAI själva sätter på sina modeller, inte ett larm om att något gått snett.</p>

<h2>Skillnaderna i praktiken</h2>
<ul>
<li><strong>Pris:</strong> Astra kostar 8 dollar per miljon input-tokens och 40 dollar per miljon output-tokens — 20 procent lägre än föregående Astra-modell. Sol ligger på 2 dollar in / 10 dollar ut, oförändrat mot GPT-6.1 Sol.</li>
<li><strong>Prestanda:</strong> Astra leder OpenAIs egna interna tester och använder enligt bolaget 22 procent färre output-tokens än sin föregångare. Sol ligger på Cognitions FrontierCode 2.0-test inom 0,5 poäng av Astra — till ungefär en femtedel av kostnaden.</li>
<li><strong>Tillgänglighet:</strong> Båda finns för Plus-, Pro-, Enterprise- och Edu-användare i ChatGPT och Codex, samt via API som <code>gpt-6.2-astra</code> och <code>gpt-6.2-sol</code>. Ett snabbare "Ultrafast"-läge finns för båda.</li>
</ul>

<h2>Vad testerna visat en vecka senare</h2>
<p>Ett oberoende kodgranskningstest med åtta inplanterade buggar gav Astra 96 procents träffsäkerhet mot 84 procent för Sol och 65 procent för gamla GPT-6.1 Sol. Samma testare valde ändå Sol som sin standardgranskare i praktiken — Astra tog ungefär dubbelt så lång tid och kostade runt fyra gånger så mycket för att hitta ett tiotal extra buggar.</p>
<p>Flera hands-on-recensioner har varit mer kritiska än lanseringsmaterialet: både Sol Ultra och Astra Ultra har enligt testare behövt mycket mer styrning vid komplexa innehållsuppgifter, och Astra misslyckades i minst ett test med att korrekt översätta en applikation. Reaktionerna på sociala medier har stundtals varit hårda — en kritisk video ("Why I Hate GPT-6.2 Astra") har dragit in över 2,1 miljoner visningar, även om mycket av kritiken är åsiktsdriven snarare än systematiskt underbyggd.</p>
<p>På den oberoende FrontierCode 2.0-rankingen placerar sig GPT-6.2 Astra på andra plats bakom <a href="/claude-fable-5-1-vs-gpt-6-astra/">Anthropics Claude Fable 5.2</a>, som toppar listan med 50,2 procent mot Astras 44,2 och Sols 43,8 procent. Artificial Analysis har också noterat att nya Sol oftare utelämnar viktiga fakta i sina svar jämfört med sin föregångare.</p>

<h2>Vad det betyder för er som väljer modell</h2>
<p>Slutsatsen efter en vecka är ungefär den OpenAI själva antydde, fast mer nyanserad: Astra är det tydliga valet när uppgiften verkligen kräver djupare resonemang och ni är beredda att betala för det i tid och pengar. Sol är den modell de flesta kommer landa i som standard — den ligger förvånansvärt nära Astra på flera riktmärken till en bråkdel av kostnaden, även om den enligt testare är något mer benägen att slarva med detaljer. Och oavsett vilken ni väljer: om rankingen på FrontierCode 2.0 är representativ ligger OpenAIs nya flaggskepp fortfarande efter Anthropics senaste modell på rent presterande, vilket gör det värt att testa båda innan ni binder er.</p>

<h2>Vanliga frågor</h2>

<h2>Källor</h2>
<p>OpenAIs egen lanseringssida (17 november 2026), samt oberoende tester och recensioner från bland annat Decrypt, VKTR, Remio, Eesel och Artificial Analysis, samt FrontierCode 2.0-benchmarken från Cognition.</p>`;

const faq = [
  {
    question: 'Vad är skillnaden mellan GPT-6.2 Astra och Sol?',
    answer: 'Astra är OpenAIs toppmodell för svåra, komplexa uppgifter inom kodning, forskning och professionellt arbete, medan Sol är en billigare och snabbare vardagsmodell. Astra kostar ungefär fyra gånger så mycket som Sol och presterar bäst på svåra uppgifter, men Sol ligger förvånansvärt nära på flera benchmarks till en bråkdel av priset.',
  },
  {
    question: 'Är GPT-6.2 Astra bättre än Claude Fable 5.2?',
    answer: 'Nej, inte enligt oberoende benchmarks. På FrontierCode 2.0-rankingen placerar sig Claude Fable 5.2 först med 50,2 procent, medan GPT-6.2 Astra kommer tvåa med 44,2 procent.',
  },
  {
    question: 'Vad kostar GPT-6.2 Astra och Sol via API:et?',
    answer: 'Astra kostar 8 dollar per miljon input-tokens och 40 dollar per miljon output-tokens. Sol kostar 2 dollar per miljon input-tokens och 10 dollar per miljon output-tokens, oförändrat mot föregångaren GPT-6.1 Sol.',
  },
  {
    question: 'Varför har mottagandet av GPT-6.2 Astra varit blandat?',
    answer: 'Flera oberoende tester visar att Astra presterar starkt på svåra uppgifter som kodgranskning, men att den är betydligt långsammare och dyrare än Sol för vardagsbruk, och att den i vissa fall behövt mer manuell styrning än väntat. Det har gjort att många testare i praktiken valt Sol som standardval trots Astras högre råstyrka.',
  },
];

async function main() {
  const row = {
    slug: 'gpt-6-2-astra-sol-skillnader-och-mottagande',
    title,
    excerpt,
    content_mdx,
    faq,
    category: 'teknik-modeller',
    tags: ['OpenAI', 'GPT-6.2', 'Astra', 'Sol', 'AI-modeller'],
    featured_image: null,
    type: 'post',
    path: '/gpt-6-2-astra-sol-skillnader-och-mottagande',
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
