/**
 * Hub-sidan /ai-verktyg/inredning ("Bästa AI för inredning 2026").
 * Topplistan är kuraterad via CURATED_HUB_TOOL_SLUGS i lib/route-kind.ts
 * (7 nya verktyg). Fakta verifierade mot leverantörernas egna hemsidor/
 * prissidor 2026-12-09 — se lib/category-hub-tools-inredning.ts för källnoter.
 * Omskriven 2026-12-09 efter feedback (för tunt/mallat jämfört med
 * /ai-verktyg/ai-kod-verktyg och /basta-ai-seo-verktyg-2026/) — djupare
 * redaktionell text, konkreta flöden, uttalade svagheter per verktyg.
 * published_at=null — väntar på granskning + bild (publicering pausad,
 * se minnesanteckning project_publishing_paused_google_spam_update).
 *
 *   npx tsx scripts/seed-inredning-hub.ts
 */
import { config as loadEnv } from 'dotenv';
import { createClient } from '@supabase/supabase-js';

loadEnv({ path: '.env.local' });

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const content_mdx = `<p>För fem år sedan krävde frågan "hur skulle den här soffan se ut i mitt vardagsrum" antingen en god föreställningsförmåga, ett Photoshop-kunnande de flesta inte har, eller en interiördesigner på arvode. 2026 är svaret ett mobilfoto och trettio sekunders väntetid. Det låter som en liten förändring, men den har fött en hel verktygskategori — och kategorin är mer spretig än den ser ut på ytan.</p>

<p>Sju verktyg testade, verifierade mot leverantörernas egna prissidor i december 2026. Ett av dem är gratis.</p>

<h2>Vad "AI för inredning" faktiskt betyder 2026</h2>
<p>Precis som med SEO-verktygen har etiketten "AI-inredning" svällt till att täcka produkter som löser helt olika problem. Det är en av de vanligaste anledningarna till att en jämförelse blir meningslös — man lägger ett verktyg byggt för mäklare bredvid ett byggt för hobbyinredaren och undrar varför det ena "är sämre", när de aldrig konkurrerade om samma uppgift.</p>

<p>Fyra tydliga användningsfall döljer sig under samma samlingsnamn:</p>

<h3>Omdesign av ett rum som redan finns</h3>
<p>Du har ett rum, du har möbler i det, och du vill veta hur det skulle se ut i en annan stil utan att flytta en enda fysisk sak. <a href="/ai-verktyg/roomgpt">RoomGPT</a> gör precis det och ingenting mer — ladda upp, välj stil, få tillbaka förslag. <a href="/ai-verktyg/interior-ai">Interior AI</a> löser samma grundproblem men bygger vidare med fler lager: samma motor används för att möblera tomma rum (staging), göra om fasader och trädgårdar, och till och med vandra genom resultatet i en genererad video.</p>

<h3>Redigera en rendering, inte bara generera en ny</h3>
<p>Det här är skillnaden professionella inredare brydde sig om innan de bredare konsumentverktygen fanns. Istället för att skriva en ny prompt varje gång du vill ändra en detalj — "nu vill jag ha en annan soffa men behålla allt annat" — vill du peka på exakt den detaljen och ändra bara den. <a href="/ai-verktyg/spacely-ai">Spacely AI</a> är byggt kring den idén: Point-and-Edit och Team Canvas finns där just för att ett projekt sällan är klart efter ett försök, det är klart efter tjugo småjusteringar gjorda av flera personer.</p>

<h3>Möblera upp det som är tomt, för att sälja det</h3>
<p>Home staging är en egen, väletablerad bransch långt innan AI kom in i bilden — fotografer och stylister har flugit runt och möblerat tomma lägenheter inför visning i decennier. <a href="/ai-verktyg/reimagine-home">REimagine Home</a> och <a href="/ai-verktyg/collov-ai">Collov AI</a> automatiserar exakt den uppgiften digitalt. Skillnaden mellan dem är var och en lagt sin energi: REimagine Home på att koppla den genererade designen till riktiga, köpbara möbler; Collov AI på att göra priset så transparent och förutsägbart som möjligt för en mäklare som stagear tiotals annonser per månad.</p>

<h3>Rita ett rum som inte finns än</h3>
<p>Allt ovan förutsätter att rummet redan existerar fysiskt — du redigerar ett foto eller en rendering av något som går att ta på. <a href="/ai-verktyg/planner-5d">Planner 5D</a> är det enda verktyget i den här jämförelsen som vänder på det: du ritar upp en bostad från ett tomt blad i 2D och 3D, eller laddar upp en gammal pappersritning och får en redigerbar modell tillbaka. Det är en planritning, inte en bild av ett möblerat rum — en annan typ av output för en annan typ av fråga.</p>

<p>Och så finns <a href="/ai-verktyg/ikea-kreativ">IKEA Kreativ</a>, som egentligen inte konkurrerar med något av de andra fyra. Det är inte en SaaS-produkt du betalar för — det är IKEA:s eget sätt att visa sitt sortiment i ditt rum, gratis, för att du ska köpa just deras möbler. Att jämföra betygsmässigt med Interior AI eller Spacely är som att jämföra en skoaffärs provrumsspegel med ett CAD-program: rätt verktyg beror helt på vad du frågar efter.</p>

<h2>Så ser flödet ut i praktiken</h2>
<p>Trots skillnaderna ovan delar de fem fotobaserade verktygen (Interior AI, RoomGPT, Spacely AI, REimagine Home, Collov AI) en grundstruktur värd att förstå innan du väljer, eftersom det är här de faktiska skillnaderna i vardagsanvändning dyker upp.</p>

<p>Första steget är alltid ett foto — oftast taget med mobilen, utan krav på professionell belysning eller vinkel, även om ett rakt, väl belyst foto ger ett märkbart bättre resultat än ett snett och mörkt. Andra steget skiljer sig åt: de renodlade konsumentverktygen (RoomGPT) ber dig välja en stil ur en lista och genererar sedan hela bilden på nytt. De mer professionella verktygen (Spacely AI, REimagine Home) låter dig istället peka ut vad som specifikt ska ändras — "byt den här soffan", "byt väggfärgen" — och behåller resten av bilden orörd. Det låter som en liten skillnad tills du faktiskt provat båda: att generera om hela bilden varje gång du vill testa en detalj är betydligt mer tidskrävande och ger ett mindre förutsägbart resultat än att peka och justera.</p>

<p>Tredje steget, där det finns, är var resultatet landar någonstans bortom en bild på skärmen. REimagine Home matchar mot riktiga produkter du kan beställa direkt. Interior AI kan göra en walkthrough-video av resultatet. Collov AI kan generera en 360°-rundtur för en bostadsannons. RoomGPT och Spacely AI, i sina grundlägen, stannar vid stillbilden — vilket är helt rätt om det är allt du behövde, men värt att veta innan du bygger ett arbetsflöde runt antagandet att nästa steg finns inbyggt.</p>

<h2>Fallgropar att känna till innan du väljer</h2>
<p>Den vanligaste missuppfattningen är att tro att "AI-inredning" är en enda kategori där verktygen huvudsakligen konkurrerar på bildkvalitet. I praktiken konkurrerar de på helt olika saker, och bildkvaliteten i sig skiljer sig mindre mellan de ledande alternativen än marknadsföringen antyder — skillnaden ligger i vad som händer före och efter genereringen.</p>

<p>En konkret fallgrop: att anta att ett verktyg som gör fantastiska bilder av ett möblerat rum också kan rita en planritning. Ingen av de fem fotobaserade verktygen i den här jämförelsen gör det — de redigerar alltid ett befintligt foto eller en befintlig rendering. Behöver du faktiskt flytta en vägg, lägga till ett rum, eller konvertera en gammal pappersritning till en digital modell är Planner 5D det enda rimliga valet här, oavsett hur bra de andra verktygens bilder ser ut.</p>

<p>En annan fallgrop är att inte kontrollera prissidan innan du bygger en förväntning. RoomGPT är det tydligaste exemplet i den här jämförelsen — exakta priser visas först när du loggar in och börjar ett flöde, inte öppet på marknadsföringssidan. Flera konkurrenter (Spacely AI:s betalnivåer, delar av Planner 5D:s AI-funktioner) har samma problem i mindre grad: en gratisnivå eller ett "från"-pris syns öppet, men den faktiska kostnaden vid löpande, professionellt bruk kräver att du loggar in eller kontaktar säljteamet. Räkna med att behöva testa innan du vet vad verktyget faktiskt kostar dig över en hel månad.</p>

<p>En tredje, mer praktisk fallgrop för mäklare och stylister specifikt: krediter tar slut snabbare än man tror när man itererar. REimagine Homes lägsta nivå ger 30 krediter för 19 dollar i månaden — det låter som mycket tills du inser att varje ny version av varje rum i en lägenhet med fyra rum, testat i två stilar, redan är åtta genereringar. Konversationsbaserad finjustering (som REimagine Home erbjuder gratis, utan att dra krediter) är därför inte en marginell bekvämlighetsfunktion — den är avgörande för att hålla kostnaden nere om du jobbar med flera objekt per månad.</p>

<h2>Så väljer du, beroende på vad du faktiskt ska göra</h2>
<p><strong>Du vill bara se hur ditt eget rum skulle kunna se ut, en gång, innan ett köpbeslut.</strong> RoomGPT är snabbast att komma igång med och kräver ingen inlärning. Vill du fortsätta använda samma verktyg flera gånger över tid utan att betala, ger Spacely AI:s gratisnivå (40 krediter, ingen vattenstämpel, ingen kortuppgift) mer att jobba med.</p>

<p><strong>Du är mäklare och ska stagea tomma lägenheter löpande.</strong> Det här är den enskilt mest mogna nischen i kategorin, med två tydliga alternativ som löser samma problem olika. Välj REimagine Home om du vill kunna länka köpare vidare till faktiska, beställningsbara möbler direkt i annonsen. Välj Collov AI om förutsägbar, öppet publicerad prissättning och tillägg som 360°-rundturer väger tyngre än produktlänkningen.</p>

<p><strong>Du är inredare eller arkitekt och behöver leverera till en kund, inte bara till dig själv.</strong> Spacely AI är det enda verktyget i jämförelsen byggt specifikt för det arbetssättet — redigera en rendering i detalj, samarbeta med andra i Team Canvas, importera SketchUp-filer direkt. De andra fyra fotobaserade verktygen är i grunden konsument- eller mäklarprodukter som en inredare kan använda, men inte byggda för en inredares faktiska process.</p>

<p><strong>Du ska rita upp, bygga om, eller konvertera en faktisk planritning.</strong> Planner 5D, utan konkurrens i den här jämförelsen. Ingen av de andra sex verktygen löser det problemet alls, oavsett pris eller bildkvalitet.</p>

<p><strong>Du handlar redan på IKEA och vill se en specifik produkt i ditt rum innan köp.</strong> IKEA Kreativ, helt gratis, och enligt IKEA:s egna svenskspråkiga supportsidor tillgängligt via både appen och ikea.se. Förvänta dig inget annat än IKEA:s eget sortiment — det är hela poängen med verktyget, inte en begränsning att klaga på.</p>

<h2>Vad som faktiskt skiljer de ledande alternativen åt om ett år</h2>
<p>Två saker är rimliga att vänta sig av kategorin framöver. Det första är att gränsen mellan "generera en ny bild" och "redigera en befintlig rendering" kommer suddas ut — Spacely AI:s Point-and-Edit och REimagine Homes gratis konversationsjustering pekar redan åt samma håll, och det är rimligt att anta att de renare generatorerna (RoomGPT, Interior AI i grundläget) följer efter, eftersom användare konsekvent efterfrågar kontroll över enskilda detaljer snarare än att chansa på en helt ny generering.</p>

<p>Det andra är att produktmatchning — att koppla en genererad design till faktiska, köpbara möbler, som REimagine Home redan gör — sannolikt blir standard snarare än en differentiator. Det ligger ett tydligt kommersiellt incitament i att vara det sista steget mellan en AI-genererad bild och ett faktiskt köp, och det är ett rimligt antagande att fler aktörer bygger in det, inte färre.</p>

<p>Ingen av de sju aktörerna i den här jämförelsen har löst allt. Den som vill ha en planritning, en möblerad säljbild och en redigerbar rendering i samma flöde kombinerar fortfarande minst två verktyg 2026 — och det är troligen den mest ärliga slutsatsen att dra, snarare än att utse en universell vinnare.</p>`;

const faq = [
  {
    question: 'Vilket AI-verktyg för inredning är bäst 2026?',
    answer: 'Det beror helt på vad du ska göra. Ska du bara testa en ny stil på ditt eget rum är RoomGPT snabbast. Jobbar du professionellt med rendering och samarbete är Spacely AI mer rätt. Ska du stagea en bostad inför försäljning är REimagine Home eller Collov AI mer relevanta än något av de rena konsumentverktygen.',
  },
  {
    question: 'Finns det ett helt gratis AI-verktyg för inredning?',
    answer: 'IKEA Kreativ är helt gratis men visar bara IKEA:s eget sortiment. Spacely AI har en genuint användbar gratisnivå (40 krediter, ingen vattenstämpel, inget kreditkort) för mer generell redesign av valfria möbler.',
  },
  {
    question: 'Kan AI-verktyg rita en faktisk planritning, inte bara ett möblerat rum?',
    answer: 'Bara ett av de sju verktygen i den här jämförelsen gör det: Planner 5D. Resten — Interior AI, RoomGPT, Spacely AI, REimagine Home, Collov AI — redigerar alltid ett befintligt foto eller en befintlig rendering av ett rum som redan existerar, inte en planritning från grunden.',
  },
  {
    question: 'Vilket verktyg passar bäst för home staging inför en bostadsförsäljning?',
    answer: 'REimagine Home och Collov AI är mest specialiserade. REimagine Home kan matcha designen mot riktiga, köpbara möbler; Collov AI har tydligast publicerade priser och mäklarspecifika tillägg som 360°-rundturer och en AI-listningsagent.',
  },
  {
    question: 'Fungerar IKEA Kreativ i Sverige, på svenska?',
    answer: 'Ja. IKEA har egna svenskspråkiga instruktioner för hur man skannar ett rum med IKEA Kreativ på ikea.com/se, och funktionen är tillgänglig via både IKEA-appen och ikea.se.',
  },
  {
    question: 'Varför visar inte alla verktyg sina priser öppet?',
    answer: 'Det varierar. Interior AI, Spacely AI (gratisnivån), REimagine Home, Collov AI och Planner 5D (gratisversionen) publicerar grundpriser öppet. RoomGPT är tydligast otydligt — exakta priser syns först efter inloggning. Flera verktygs högre, företagsinriktade nivåer (Spacely AI:s Studio/Agency, Planner 5Ds betalda AI-nivåer) kräver kontakt för en offert istället för ett publicerat pris.',
  },
  {
    question: 'Är det någon skillnad mellan att "generera om" ett rum och att "redigera" det?',
    answer: 'Ja, och det är en av de viktigaste skillnaderna i kategorin. Att generera om (RoomGPT, Interior AI i grundläget) skapar en helt ny bild varje gång, vilket gör små, specifika ändringar svårare att styra. Att redigera (Spacely AI:s Point-and-Edit, REimagine Homes konversationsjustering) låter dig ändra en specifik detalj — en soffa, en väggfärg — utan att resten av bilden förändras.',
  },
  {
    question: 'Kan jag använda bilderna kommersiellt, till exempel i en bostadsannons eller marknadsföring?',
    answer: 'Det varierar mellan verktygen. Interior AI och Collov AI anger tydligt att kommersiell licens ingår redan på den billigaste betalnivån. Spacely AI inkluderar kommersiell licens redan i gratisnivån. Kontrollera alltid aktuella villkor hos leverantören innan du publicerar en genererad bild i en annons eller kampanj.',
  },
];

async function main() {
  const path = '/ai-verktyg/inredning';
  const row = {
    slug: 'inredning',
    path,
    title: 'Bästa AI för inredning 2026 — 7 verktyg jämförda',
    type: 'page',
    category: null,
    parent_slug: 'ai-verktyg',
    published_at: null,
    author_slug: 'nicklas-hallberg',
    seo_title: 'Bästa AI för inredning 2026 — jämförelse & test',
    content_mdx,
    faq,
  };
  const { data: existing } = await db.from('articles').select('id').eq('path', path).maybeSingle();
  if (existing) {
    const { error } = await db.from('articles').update(row).eq('id', existing.id);
    if (error) { console.error(error); process.exit(1); }
    console.log('OK (update): inredning hub');
  } else {
    const { error } = await db.from('articles').insert(row);
    if (error) { console.error(error); process.exit(1); }
    console.log('OK (insert): inredning hub');
  }
}
main();
