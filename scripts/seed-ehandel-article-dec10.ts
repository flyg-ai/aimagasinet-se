/**
 * Ny long-form artikel som ersätter hub-sidan /ai-verktyg/e-handel (46 i
 * snittposition, 0 klick på 412 exponeringar senaste 90 dagarna — se
 * research i chatten 2026-12-10). Samma omvandling som redan gjordes för
 * SEO-hubben (redirects.seo-test.mjs, /basta-ai-seo-verktyg-2026): byt format
 * från tunn hub till djup artikel, 301 den gamla hubben hit, lägg till ett
 * CATEGORIES-kort i MasterHubTemplate som pekar direkt på artikeln.
 *
 * Skapas som UTKAST (published_at: null) — väntar på godkännande innan
 * publicering, redirect och MasterHubTemplate-ändring.
 *
 * npx tsx scripts/seed-ehandel-article-dec10.ts
 */
import { config } from 'dotenv';
config({ path: '.env.local' });
import { createClient } from '@supabase/supabase-js';

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
  auth: { persistSession: false },
});

const content = `
<p>De flesta svenska e-handlare har redan ett AI-verktyg i butiken utan att ha valt det aktivt — det kom inbyggt i Shopify eller WooCommerce. Frågan är inte längre <em>om</em> du ska använda AI, utan vilka av de tjugotalet verktyg som faktiskt är värda att lägga till runt det du redan har.</p>

<p>I den här artikeln går vi igenom vilka verktyg som faktiskt är värda pengarna, sorterat efter var i din butiks vardag de gör skillnad: vad kunden möter när den surfar in, vad som händer i kassan, och vad som sker efter köpet — med hänsyn till att en enmansbutik och ett team med tiotusen produkter sällan ska välja samma verktyg.</p>

<p>Skalan på det här skiljer sig rejält beroende på var du står. En enmansbutik med 50 produkter löser mer med ett gratis generalistverktyg och en chatbot för en hundralapp i månaden än med en enda rad i resten av den här artikeln. En butik med tiotusen SKU:er och ett helt team runt den har andra problem — där handlar det om att inte duplicera funktionalitet över fyra olika verktyg som alla säljer "AI-personalisering" men löser samma smala problem på fyra olika sätt. Vi försöker vara tydliga om vilket läge varje rekommendation passar, i stället för att låtsas att ett enda svar gäller alla.</p>

<h2>Vad AI faktiskt gör någonstans i en webshop 2026</h2>

<p>"AI för e-handel" är ett paraplybegrepp som täcker ett tiotal helt olika tekniker — språkmodeller som skriver text, rekommendationsmotorer som analyserar klickmönster, bildmodeller som redigerar foton, och prognosmodeller som räknar på historiska säljdata. De delar ingen gemensam leverantör, ingen gemensam prissättning och sällan samma underliggande teknik. Det enda de delar är att de sparar en människa manuellt arbete genom att hitta mönster i data snabbare än ett öga kan.</p>

<p>Dela upp din butik i fem moment och AI:ns roll blir tydligare. <strong>Innan besöket</strong> skriver AI produktbeskrivningar och annonstexter. <strong>Under besöket</strong> personaliserar den vad kunden ser och svarar på frågor via chatbot. <strong>Vid kassan</strong> föreslår den tillägg och fångar upp tveksamma köpare. <strong>Efter köpet</strong> sköter den uppföljningsmejl, recensionsinsamling och returhantering. <strong>I bakgrunden</strong> räknar den på lagernivåer och priser.</p>

<p>Det är sällan ett enda verktyg som täcker allt det här bra. De flesta framgångsrika implementeringar vi sett är tre till fem specialiserade verktyg som pratar med varandra via din plattform, inte en enda allt-i-ett-lösning.</p>

<p>Anledningen är strukturell, inte en brist hos någon enskild leverantör. Ett verktyg som är byggt för att vara riktigt bra på personalisering av startsidan har sällan samma kvalitet på sin kundservicemodul som ett verktyg byggt enbart för kundservice — och tvärtom. Allt-i-ett-plattformar löser det genom att vara "tillräckligt bra" på allt, vilket passar vissa butiker (framför allt de som vill minimera antal leverantörsavtal) men sällan ger bäst resultat i en enskild kategori. Räkna med att din riktiga stack växer organiskt snarare än köps in på en gång.</p>

<table>
<thead><tr><th>Verktyg</th><th>Löser</th><th>Bäst för</th><th>Prisnivå</th></tr></thead>
<tbody>
<tr><td>Shopify AI</td><td>Plattform, allt-i-ett</td><td>Shopify-butiker som vill ha AI inbyggt</td><td>Ingår i Shopify-abonnemanget</td></tr>
<tr><td>WooCommerce AI</td><td>Plattform, allt-i-ett</td><td>WordPress-butiker</td><td>Gratis grund, tillägg kan kosta</td></tr>
<tr><td>Tidio</td><td>Chatbot/kundservice</td><td>Små butiker, snabb start</td><td>Låg, gratisnivå finns</td></tr>
<tr><td>Klaviyo AI</td><td>E-post/SMS</td><td>Butiker med återkommande kunder</td><td>Skalar med antal kontakter</td></tr>
<tr><td>Nosto</td><td>Personalisering</td><td>Hög trafik, stort sortiment</td><td>Hög, kräver volym för att löna sig</td></tr>
<tr><td>Rebuy</td><td>Merförsäljning i kassan</td><td>Shopify-butiker som vill höja ordervärdet</td><td>Medel</td></tr>
<tr><td>Yotpo AI</td><td>Recensioner/lojalitet</td><td>Varumärken som bygger på socialt bevis</td><td>Medel, skalar med volym</td></tr>
<tr><td>Octane AI</td><td>Quiz/produktvägledning</td><td>Sortiment där kunder behöver hjälp att välja</td><td>Medel</td></tr>
</tbody>
</table>
<p>(Fullständig recension av varje verktyg länkas där det diskuteras djupare nedan.)</p>

<h2>AI-agenter som handlar åt kunden — det nya 2026</h2>

<p>Den här kategorin är orolig och ofullständig jämfört med resten av artikeln, men den går inte att hoppa över eftersom den rör själva grunden för hur folk kommer handla framöver: en AI-assistent som handlar <em>åt</em> kunden i stället för att bara hjälpa kunden handla.</p>

<p>OpenAI testade det mest konkreta exemplet — Instant Checkout, köp direkt i ChatGPT-fönstret — från september 2025. Enligt <a href="https://www.cnbc.com/2026/03/20/open-ai-agentic-shopping-etsy-shopify-walmart-amazon.html">CNBC</a> lades funktionen ner i mars 2026 efter svag anslutning: bara ett tiotal handlare gick live, och Etsy beskrev köpvolymen genom funktionen som låg. OpenAI bytte riktning till en modell där ChatGPT hjälper kunden <em>upptäcka</em> en produkt men skickar vidare köpet till handlarens egen sajt eller en dedikerad app inom ChatGPT, byggd med OpenAIs Agentic Commerce Protocol (utvecklat tillsammans med Stripe).</p>

<p>Det betyder inte att agentisk handel är död, bara att den gick en annan väg än "köp direkt i chattfönstret". Google driver en konkurrerande standard, Universal Commerce Protocol, med samma grundtanke: låta en AI-agent upptäcka och initiera köp över flera handlares sajter via ett gemensamt protokoll i stället för handlarspecifika integrationer. Vi har inte själva kunnat verifiera exakt vilka svenska handlare, om några, som redan är anslutna till något av protokollen — det är fortfarande tidigt skede även globalt.</p>

<p>Vad ska en svensk e-handlare faktiskt göra med den informationen idag? Inte investera i en egen "AI-shopping-agent-integration" i brådraska — marknaden har redan visat att det första försöket kraschlandade. Men väl hålla ett öga på om dina produktdata (produktflöden, lagerstatus, priser) är strukturerade på ett sätt som en extern AI-agent faktiskt kan läsa korrekt, eftersom det är den grunden som behövs oavsett vilket protokoll som vinner. Ett strukturerat, uppdaterat produktflöde (samma data du redan skickar till Google Shopping) är den bästa förberedelsen som finns att göra just nu.</p>

<p>Perspektiv värt att hålla i minnet: det här är ett fält där den tongivande aktören (OpenAI) redan har lagt om kursen en gång inom ett halvår. Bygg ingenting som är beroende av att ett specifikt protokoll vinner. Bygg i stället det som gör nytta oavsett utfall — rena, aktuella produktdata och en tydlig produktstruktur — och låt de stora plattformarna (Shopify, Google, OpenAI) slåss om vilket lager som faktiskt vinner marknadsandelar innan du investerar egen utvecklingstid i det.</p>

<h2>Verktyg för kundservice och chatbot</h2>

<div data-block="toplist">{"title": "Verktyg för kundservice", "sort": "editorial", "items": [
  {"review": "tidio", "badge": "Bäst för en liten butik", "text": "Igång på en eftermiddag, hanterar leverans- och returfrågor dygnet runt."},
  {"review": "intercom-ai", "badge": "Bäst för ett växande supportteam", "text": "Bredare plattform när volymen passerat det en enkel butiks-chatbot klarar."},
  {"review": "freshdesk-ai", "badge": "Bäst pris för flera supportkanaler samlat", "text": "Ärendehantering och chatbot i samma abonnemang."}
], "note": "Ordningen är redaktionell — vilken som passar bäst beror på hur stort supportteamet redan är."}</div>

<p>Kundtjänst är där flest e-handlare ser första resultatet, av en enkel anledning: frågorna är repetitiva. Var är min order, hur fungerar returen, finns storlek M i lager — samma fem, sex frågetyper upprepas om och om igen, och det är exakt det en AI-chatbot är bra på att lösa utan att det blir opersonligt.</p>

<p><a href="/ai-verktyg/tidio">Tidio</a> är vårt förstahandsval för mindre butiker. Lyro, Tidios AI-motor, kopplas mot ditt orderflöde och kan svara på leverans- och returfrågor utan mänsklig inblandning, och eskalerar automatiskt det den inte klarar. Du är igång på någon dag, inte några veckor.</p>

<p>Växer du förbi det och får ett supportteam att hantera, passar <a href="/ai-verktyg/intercom-ai">Intercom AI</a> bättre — den är byggd för flera agenter som delar samma inkorg, med AI som föreslår svar och sammanfattar långa ärendetrådar åt den mänskliga handläggaren i stället för att bara svara autonomt. <a href="/ai-verktyg/freshdesk-ai">Freshdesk AI</a> löser samma problem till ett lägre pris och passar bättre om du redan har flera supportkanaler (mejl, chatt, telefon) som ska samlas i ett system. Behöver du gå ännu djupare, <a href="/ai-verktyg/kundservice">har vi en egen, bredare jämförelse av AI för kundservice</a> som också täcker Zendesk, HubSpot och Salesforce Einstein.</p>

<p>Kanalen spelar också roll. En webchatbot på sajten räcker inte om dina kunder faktiskt hör av sig via Instagram, Messenger eller WhatsApp i stället — vilket blir vanligare för e-handlare som säljer visuellt tunga produkter (mode, inredning, skönhet). Kontrollera specifikt om den chatbot du överväger faktiskt kopplar ihop svaren över kanaler, så att en kund som börjar i en DM och fortsätter på sajten inte behöver förklara sitt ärende två gånger.</p>

<p>Det som faktiskt avgör om en chatbot känns bra eller urusel är inte vilken AI-modell den kör på, utan hur tydlig den är om sina begränsningar. Kunder accepterar AI-support väl så länge de vet att en människa finns en knapptryckning bort. En bot som låtsas vara mänsklig och sen kör fast i en loop är det som får folk att lämna sajten utan att köpa.</p>

<p>Ett konkret sätt att testa innan lansering: skriv ner de tio frågor din nuvarande kundtjänst oftast får (exportera gärna ur ert mejl- eller chattverktyg om ni har historik) och kör exakt de frågorna mot botens testmiljö innan den går live mot riktiga kunder. Om boten hanterar åtta av tio bra, lansera med tydlig eskaleringsväg för de två övriga. Om den hanterar färre än sex av tio, är den inte redo — oavsett vad leverantörens demo visade.</p>

<h2>Verktyg för att bygga och driva butiken</h2>

<div data-block="toplist">{"title": "Verktyg för plattform och sajtbygge", "sort": "editorial", "items": [
  {"review": "shopify-ai", "badge": "Bäst om du redan kör Shopify", "text": "Inbyggd AI i hela plattformen, inget extra att koppla in."},
  {"review": "woocommerce-ai", "badge": "Bäst för WordPress/WooCommerce", "text": "Samma typ av inbyggda AI-funktioner för dig som inte vill byta plattform."},
  {"review": "wix-ai", "badge": "Bäst om du bygger från grunden", "text": "Genererar en komplett butiksstruktur från en textbeskrivning."},
  {"review": "10web", "badge": "Bäst för en befintlig WordPress-sajt du vill bygga om", "text": "AI-driven ombyggnad av en redan existerande sajt."},
  {"review": "hostinger-ai", "badge": "Bäst pris för en ny, enkel butik", "text": "Snabbast och billigast väg från idé till publicerad butik."}
], "note": "De två första är inbyggd AI i en plattform du redan kan ha. De tre sista är för dig som bygger en ny butik eller bygger om en befintlig."}</div>

<p>Innan du ens börjar leta efter fristående AI-verktyg: kolla vad som redan ligger i din plattform. Både Shopify och WooCommerce har byggt in betydligt mer AI-funktionalitet 2026 än de hade för två år sedan, och mycket av det täcker samma behov som dyrare tilläggsverktyg löser.</p>

<p><a href="/ai-verktyg/shopify-ai">Shopify AI</a> (Sidekick och Magic) skriver produktbeskrivningar utifrån dina egna produktdata, föreslår layoutändringar och svarar på driftfrågor om din butik direkt i adminpanelen. Fördelen är att allt redan är kopplat till din verkliga data — inget extra API-nyckel-pyssel.</p>

<p><a href="/ai-verktyg/woocommerce-ai">WooCommerce AI</a> är mer modulärt eftersom WooCommerce i grunden är ett WordPress-plugin — AI-funktionerna kommer via tillägg snarare än en enda inbyggd motor, vilket ger mer flexibilitet men kräver att du själv sätter ihop stacken.</p>

<p>Driver du på en annan plattform (Magento, egenutvecklad lösning) saknar du ofta den här typen av inbyggd AI helt, vilket är en av anledningarna till att fristående verktyg som de nedan existerar — de fyller samma behov plattformsoberoende.</p>

<p>Ett vanligt missförstånd är att tro att plattformens inbyggda AI och ett fristående verktyg konkurrerar. I praktiken kompletterar de varandra oftare än de överlappar: Shopify AI hjälper dig driva själva butiken, medan ett fristående verktyg som Klaviyo eller Nosto löser ett specifikt moment (e-post, personalisering) djupare än plattformen gör på egen hand. Byt inte bort det inbyggda för det fristående — lägg det fristående ovanpå, där plattformen själv är svagast.</p>

<p>Behöver du i stället en ny webshop från grunden, eller bygger du om en befintlig, har sajtbyggarna fått rejäla AI-lyft de senaste åren. <a href="/ai-verktyg/wix-ai">Wix AI</a> genererar en komplett butiksstruktur, produktsidor inkluderade, från en textbeskrivning av vad du säljer. <a href="/ai-verktyg/10web">10Web</a> är mer riktat mot den som redan har en WordPress-sajt och vill bygga om den med AI-hjälp snarare än börja om. <a href="/ai-verktyg/hostinger-ai">Hostinger AI</a> är det snabbaste och billigaste alternativet av de tre om du bara vill ha en enkel butik publicerad utan att fastna i detaljer.</p>

<p>Det här är fortfarande ett eget beslut skilt från resten av den här artikeln, så <a href="/ai-verktyg/hemsidebyggare">se vår fullständiga jämförelse av AI-hemsidebyggare</a> om valet av plattform själv är det du fastnat på, inte vilka verktyg du ska lägga ovanpå den.</p>

<p>En varning innan du väljer plattform enbart för dess AI-funktioner: byt aldrig e-handelsplattform för en AI-funktion ensam. Flytten av produktdata, kundregister, SEO-värde och betalningsintegrationer är ett betydligt större projekt än det AI-löftet som lockade dig till flytten. Om din nuvarande plattform (Shopify, WooCommerce eller annat) redan fungerar, lägg i stället ett fristående AI-verktyg ovanpå den i stället för att byta hela grunden.</p>

<p>Allt ovan förutsätter att du vill bygga inom en färdig plattforms ramar. Det gör inte alla — en del vill ha en butik som inte ser ut eller fungerar som tiotusen andra Shopify-butiker, eller har ett behov (ett ovanligt bokningsflöde, en egen prismotor) som inte går att lösa med en vanlig app. Där kommer en annan generation AI-verktyg in: de som kodar en riktig, egen webbapp åt dig i stället för att konfigurera en färdig mall.</p>

<div data-block="toplist">{"title": "Verktyg för att koda en helt egen butik", "sort": "editorial", "items": [
  {"review": "lovable", "badge": "Bäst för att snabbast gå från idé till fungerande app", "text": "Beskriv butiken i text och få en fungerande webbapp med databas och inloggning, redo att koppla mot ett betalningsflöde."},
  {"review": "bolt-new", "badge": "Bäst för snabba prototyper direkt i webbläsaren", "text": "Bygger och kör koden direkt i webbläsaren utan lokal installation, bra för att testa en idé samma dag."},
  {"review": "v0", "badge": "Bäst för ett snyggt, produktionsnära gränssnitt", "text": "Vercels verktyg för att generera React-komponenter och sidor utifrån en beskrivning eller skiss."},
  {"review": "claude-code", "badge": "Bäst om du eller en utvecklare vill äga koden fullt ut", "text": "AI-assistent i terminalen som skriver, testar och itererar i en riktig kodbas — kräver mer teknisk förståelse än de övriga tre."}
], "note": "Skiljer sig från Shopify, Wix och de andra ovan genom att du får en egen kodbas du äger helt, i stället för att bygga inom en färdig plattforms mallar och appar."}</div>

<p>Nackdelen är densamma som fördelen: du äger allt, vilket betyder att du också äger ansvaret för drift, säkerhet, betalningsintegration och underhåll som annars sköts åt dig av Shopify eller WooCommerce. Det här är ett rimligt val för en teknisk grundare eller en butik med ett genuint udda behov — sällan det enklaste valet för någon som bara vill komma igång snabbt.</p>

<h2>Verktyg för personalisering och merförsäljning</h2>

<div data-block="toplist">{"title": "Verktyg för personalisering", "sort": "editorial", "items": [
  {"review": "nosto", "badge": "Bäst för personalisering i större skala", "text": "Kräver trafikvolym för att löna sig, men stark när den finns."},
  {"review": "rebuy", "badge": "Bäst för merförsäljning i kassan", "text": "Personaliserade tillägg precis innan kunden betalar."},
  {"review": "octane-ai", "badge": "Bäst för quiz-driven produktvägledning", "text": "Hjälper osäkra besökare hitta rätt produkt genom några frågor."},
  {"review": "carthook", "badge": "Bäst för erbjudanden direkt efter köpet", "text": "Post-purchase-upsell innan kunden ens lämnat kassasidan."}
], "note": "Ordningen är redaktionell — vilken som ger mest beror på var i köpresan ditt läckage faktiskt sitter."}</div>

<p>Personalisering är den kategori där förväntningarna oftast krockar med verkligheten. Löftet är "varje besökare ser sin egen butik". Verkligheten är att modellerna behöver tillräckligt mycket beteendedata för att hitta mönster — en butik med få återkommande besökare ser sällan den effekt säljsnacket utlovar.</p>

<p><a href="/ai-verktyg/nosto">Nosto</a> är den mest etablerade spelaren här och fungerar plattformsoberoende (Shopify, Magento, egna lösningar). Den analyserar beteende i realtid och anpassar startsida, kategorisidor och rekommendationsmoduler. Men den är dyr relativt sin konkurrens, och det är pengar i sjön om du inte har volymen att mata den.</p>

<p><a href="/ai-verktyg/octane-ai">Octane AI</a> löser ett snävare men ofta mer lönsamt problem: att hjälpa en osäker besökare hitta rätt produkt genom ett kort quiz i stället för att scrolla genom hela sortimentet. Fungerar särskilt bra för sortiment med många liknande varianter — hudvård, kosttillskott, möbler — där valet i sig är det som stoppar köpet.</p>

<p><a href="/ai-verktyg/rebuy">Rebuy</a> och <a href="/ai-verktyg/carthook">CartHook</a> jobbar i samma hörna men vid ett annat ögonblick: precis innan betalningen. Rebuy föreslår personaliserade tillägg baserat på vad som redan ligger i kundvagnen, CartHook är mer specialiserad på post-purchase-erbjudanden direkt efter att kortet dragits. Båda är byggda för Shopify och ger ofta snabbare, mätbar effekt på genomsnittligt ordervärde än en bred personaliseringsplattform — just eftersom de agerar i ett ögonblick där kunden redan bestämt sig för att köpa.</p>

<p>En praktisk tumregel för att välja mellan de tre: om du har hög trafik men låg konvertering, titta på Nosto (problemet sitter i vad besökaren ser innan den bestämt sig). Om du har okej konvertering men lågt ordervärde, titta på Rebuy eller CartHook (problemet sitter i vad som händer efter att beslutet redan är fattat). Att köpa en bred personaliseringsplattform för ett problem som egentligen sitter i kassaflödet är ett av de vanligaste felköpen vi ser.</p>

<h2>Verktyg för e-postmarknadsföring</h2>

<div data-block="toplist">{"title": "Verktyg för e-post och SMS", "sort": "editorial", "items": [
  {"review": "klaviyo-ai", "badge": "Bäst för Shopify- och WooCommerce-butiker", "text": "AI-skrivna flöden för övergivna varukorgar och återköp."}
], "note": "Vårt förstahandsval. Bredare alternativ (Mailchimp, ActiveCampaign, HubSpot) går vi igenom i en egen, separat jämförelse."}</div>

<p>Den mest underskattade AI-vinsten i e-handel sitter inte i chatboten, utan i mejlkorgen. <a href="/ai-verktyg/klaviyo-ai">Klaviyo AI</a> är marknadsledaren för Shopify- och WooCommerce-butiker och använder AI för att skriva och optimera flöden för övergivna varukorgar, återköpspåminnelser och produktrekommendationer i nyhetsbrev — den typen av automatisering som brukar stå för en oproportionerligt stor andel av den totala omsättningen när den väl är rätt inställd.</p>

<p>Behöver du bredare e-postfunktionalitet än det Klaviyo erbjuder, eller kör du på en annan plattform, <a href="/ai-verktyg/e-postmarknadsforing">har vi en egen, bredare jämförelse av AI för e-postmarknadsföring</a> som också täcker Mailchimp, ActiveCampaign och HubSpot.</p>

<p>Det som konkret skiljer ett AI-flöde från ett traditionellt är timingen, inte bara texten. Ett traditionellt flöde för övergivna varukorgar skickar samma tre mejl vid samma tidpunkter till alla. Ett AI-styrt flöde justerar både innehåll och sändningstid efter när just den kunden historiskt brukar öppna mejl, och vilka produkter den brukar reagera på — vilket i praktiken ofta är skillnaden mellan ett flöde som ignoreras och ett som konverterar.</p>

<h2>Verktyg för recensioner och lojalitet</h2>

<div data-block="toplist">{"title": "Verktyg för recensioner och lojalitet", "sort": "editorial", "items": [
  {"review": "yotpo-ai", "badge": "Bäst för recensioner och lojalitetsprogram", "text": "Samlar in, sammanfattar och visar upp kundomdömen med AI."}
], "note": "Starkast effekt för butiker som redan har en kundbas och historik att bygga på."}</div>

<p><a href="/ai-verktyg/yotpo-ai">Yotpo AI</a> samlar in kundrecensioner, sammanfattar dem och använder AI för att identifiera vilka omdömen som faktiskt påverkar köpbeslut — inte bara de mest positiva, utan de mest <em>specifika</em>. Kopplat till ett lojalitetsprogram blir det ett verktyg som både ökar förtroendet hos nya besökare och får befintliga kunder att komma tillbaka. Särskilt stark effekt har den visat sig ha för Shopify Plus-butiker som redan har en kundbas att bygga lojalitet på — för en nystartad butik utan historik är nyttan betydligt mindre given.</p>

<p>Värdet sitter i att AI:n filtrerar bruset. En butik med tusen recensioner kan inte visa alla, och de mest positiva ("Älskar den!!") säger ingenting en osäker köpare kan använda. En AI-sammanfattning som lyfter fram "Många nämner att den passar bra för resor, färre nämner batteritiden" är betydligt mer användbar för en kund som faktiskt vacklar mellan två produkter — och det är den typen av sammanfattning Yotpo och liknande verktyg är byggda för att generera automatiskt i stället för att en redaktör ska läsa igenom hundratals recensioner manuellt.</p>

<h2>Verktyg för annonser och kreativt innehåll</h2>

<div data-block="toplist">{"title": "Verktyg för annonsmaterial", "sort": "editorial", "items": [
  {"review": "adcreative-ai", "badge": "Bäst för annonsbanners och copy-varianter", "text": "Genererar konverteringsoptimerade varianter utifrån din produktbild och varumärkesprofil."},
  {"review": "heygen", "badge": "Bäst för video och UGC-liknande annonser", "text": "AI-avatarer som talar i produktvideor, utan att anlita kreatörer."}
], "note": "Bredare jämförelser av både annonsverktyg och sociala medier-verktyg finns separat — se länkar nedan."}</div>

<p>Trafiken in till butiken är sitt eget AI-kapitel, och det är redan ett så stort ämne att vi täckt det separat i detalj. Kort sagt: AI-genererad annonscreative (bildvarianter, copy-varianter, automatisk budgetoptimering mellan annonsvarianter) har blivit standard snarare än avancerat 2026, och <a href="/ai-verktyg/marknadsforing/annonser">vår fullständiga jämförelse av AI för annonser</a> går igenom vilka fler verktyg som faktiskt sparar tid jämfört med att bara lägga på fler manuella varianter i Meta Ads Manager.</p>

<p>Samma gäller organiskt innehåll på sociala plattformar — produktvideor, UGC-liknande klipp och schemaläggning. <a href="/ai-verktyg/sociala-medier">Vår jämförelse av AI för sociala medier</a> täcker det området bredare än vi gör här, eftersom det inte är unikt för e-handel på samma sätt som resten av den här artikeln.</p>

<h2>Verktyg för produktbilder</h2>

<div data-block="toplist">{"title": "Verktyg för produktbilder", "sort": "editorial", "items": [
  {"review": "flair-ai", "badge": "Bäst för snygga, säljande miljöer", "text": "Genererar studio- och livsstilsmiljöer runt dina vanliga produktfoton."},
  {"review": "photoroom", "badge": "Bäst för snabb bakgrundsborttagning", "text": "Tar bort bakgrund och lägger till realistiska skuggor på sekunder."},
  {"review": "claid-ai", "badge": "Bäst för stora kataloger via API", "text": "Automatisk upplösnings- och färgförbättring i bulk, inte en bild i taget."}
], "note": "Ordningen är redaktionell — vilken som passar beror på om du redigerar enstaka bilder manuellt eller kör hela katalogen genom ett API."}</div>

<p>Bra produktbilder är fortfarande den enskilt starkaste konverteringsfaktorn i e-handel, och det är samtidigt det område där AI gör den mest konkreta och omedelbara skillnaden: bakgrundsborttagning, uppskalning, modellvisualisering och variantgenerering på minuter istället för en fotostudio-dag.</p>

<p>Det är ett så stort och eget ämne att vi gett det en egen, djupare genomgång — <a href="/ai-verktyg/produktbilder">se vår fullständiga jämförelse av AI för produktbilder</a> för fler verktygsval beroende på om du säljer på Shopify, Amazon eller Etsy.</p>

<p>Värt att nämna här, eftersom det ofta missas: AI-genererade produktbilder har en juridisk sida också. Om en AI-modell visar en produkt på ett sätt som inte stämmer med verkligheten — en felaktig färgnyans, en detalj som inte finns på den riktiga varan — är det fortfarande du som handlare som ansvarar för att marknadsföringen är korrekt, inte verktyget som genererade bilden. Kontrollera alltid en AI-redigerad bild mot den faktiska produkten innan den publiceras, särskilt vid färg- och materialåtergivning.</p>

<h2>Verktyg för produkttexter och copy</h2>

<div data-block="toplist">{"title": "Verktyg för produkttexter", "sort": "editorial", "items": [
  {"review": "chatgpt", "badge": "Bäst generalistverktyg, gratis att börja med", "text": "Klarar produktbeskrivningar galant med rätt promptmall och egen produktdata."},
  {"review": "claude", "badge": "Bäst för längre, mer nyanserad copy", "text": "Samma styrka som ChatGPT, ofta bättre på att hålla en konsekvent ton genom en hel katalog."},
  {"review": "jasper-ai", "badge": "Bäst för färdiga mallar och bulk", "text": "Byggt specifikt för marknadsföringstext i volym, med mallar för produktbeskrivningar."},
  {"review": "copy-ai", "badge": "Bäst pris för korta texter i stora mängder", "text": "Snabb bulk-generering mot hela kataloger samtidigt."}
], "note": "De två första är generalistverktyg du troligen redan betalar för. De två sista är specialiserade på copy i volym."}</div>

<p>Har du ett sortiment på hundratals eller tusentals artiklar vet du hur orealistiskt det är att skriva unika, sökoptimerade texter för varje produkt manuellt. Det är här generalistverktygen kommer in — <a href="/ai-verktyg/chatgpt">ChatGPT</a> och <a href="/ai-verktyg/claude">Claude</a> klarar uppgiften galant med rätt promptmall och tillräckligt detaljerad produktdata, utan att du behöver betala för ett specialiserat verktyg.</p>

<p>Vill du ha något mer renodlat för copy i volym finns <a href="/ai-verktyg/jasper-ai">Jasper AI</a> och <a href="/ai-verktyg/copy-ai">Copy.ai</a>, båda med färdiga mallar för produktbeskrivningar och bulk-generering mot hela kataloger samtidigt.</p>

<p>Det som alltid gäller oavsett verktyg: en AI-genererad text som inte skiljer sig från konkurrentens AI-genererade text presterar sällan bra i sökresultat. Generiska specifikationslistor rankar inte. Det som fungerar är att mata modellen med vad som faktiskt gör just din produkt annorlunda — material, tillverkningsprocess, en specifik kundnytta — och låta AI:n göra själva skrivjobbet på den informationen, inte hitta på den.</p>

<p>Ett praktiskt flöde som fungerar för de flesta kataloger: samla fem till tio rader faktisk, specifik information per produkt (inte "hög kvalitet" utan "vadderad sula, 4 mm, testad för 10 000 steg"), be modellen skriva tre olika längder (kort för produktkort, mellan för produktsidan, lång för en eventuell landningssida), och läs alltid igenom resultatet innan publicering — särskilt de första veckorna när du fortfarande kalibrerar promptmallen mot ditt eget varumärkesspråk.</p>

<h2>Vad du ska tänka på innan du väljer</h2>

<h3>Integration med det du redan har</h3>
<p>Kontrollera alltid hur djup integrationen mot din plattform faktiskt är innan du betalar för något. En ytlig integration kan betyda att du fortfarande gör mycket manuellt; en djup integration hanterar dataflödena automatiskt i realtid. Be om en konkret genomgång av hur data flödar mellan verktyget och din butik, inte bara ett "ja, vi har en Shopify-app".</p>

<p>Ett bra test: fråga leverantören vad som händer om du ändrar lagerstatus eller pris på en produkt direkt i din plattform. En djup integration uppdaterar verktyget inom minuter. En ytlig integration kan dröja timmar, eller kräva en manuell synk-knapp — vilket i praktiken betyder att verktyget visar fel information för kunden under tiden.</p>

<h3>Skalbarhet och prissättning</h3>
<p>De flesta verktyg i den här artikeln prissätts efter trafik, antal kontakter eller antal produkter. Räkna på hur kostnaden utvecklas om din butik dubblar omsättningen nästa år — ett verktyg som är billigt idag kan bli oproportionerligt dyrt vid volym, och tvärtom.</p>

<p>Be alltid om prisexempel vid dubbel och tredubbel volym, inte bara dagens. Vissa leverantörer prissätter progressivt (kostnaden per enhet sjunker med volym), andra linjärt, och några har ett pristak som bryts vid en viss gräns och kräver en helt ny, dyrare avtalsnivå. Det är den sista varianten som orsakar de obehagliga överraskningarna när en kampanj plötsligt lyckas bättre än väntat.</p>

<h3>Datakvalitet och GDPR</h3>
<p>Personaliseringsverktyg behöver beteendedata, köphistorik och ibland demografisk information för att fungera. Kontrollera var data lagras och om leverantören faktiskt uppfyller GDPR-kraven — inte bara påstår det i en FAQ. Det är ett område fler e-handlare underskattar komplexiteten i än de borde.</p>

<p>Datakvalitet är den andra halvan av samma problem. Ett AI-verktyg är bara så bra som den data det matas med — felaktiga lagersaldon, inkonsekventa produktkategorier eller dubblettkunder i kundregistret sprids rakt in i varje rekommendation, varje prognos och varje chatbot-svar verktyget ger. Städa din egen data innan du förväntar dig att ett nytt AI-verktyg ska lösa ett problem som egentligen sitter i din befintliga datahygien.</p>

<h3>Möjlighet att testa och mäta</h3>
<p>De bästa verktygen erbjuder inbyggd A/B-testning och tydlig rapportering. Utan det vet du aldrig om resultatet beror på verktyget eller på något annat som hände samtidigt — en kampanj, en säsong, en konkurrent som höjde sina priser. Definiera vilket mått du utvärderar mot <em>innan</em> du börjar testperioden, inte efteråt.</p>

<h3>Supportnivå när något går fel</h3>
<p>Ett AI-verktyg som missköter sig syns ofta direkt mot kund — en chatbot som svarar fel, en personaliseringsmotor som visar fel pris. Fråga konkret vilken responstid leverantören garanterar vid ett akut fel, inte bara vilken support som ingår i abonnemanget. Ett verktyg utan svensk eller europeisk support kan betyda att ett fel som uppstår en fredag kväll inte är löst förrän måndag — oacceptabelt om det handlar om priser som visas fel mot kund.</p>

<div data-block="callout">{"variant": "tips", "title": "Testa innan du binder dig", "text": "Nästan alla verktyg i den här artikeln erbjuder en gratis testperiod eller en låg instegsnivå. Sätt en tydlig baslinje (konverteringsgrad, genomsnittligt ordervärde, svarstid i kundservice) innan testperioden startar — annars går det inte att avgöra om förändringen efteråt faktiskt beror på verktyget."}</div>

<h2>Vilka verktyg passar vilken typ av butik</h2>

<h3>Små och medelstora e-handlare</h3>
<p>Prioritera enkelhet och låg implementationströskel. En chatbot som Tidio kommer igång på dagar, inte veckor, och ger omedelbar effekt på supportvolymen. För produkttexter räcker ett generalistverktyg som ChatGPT eller Claude med rätt promptstruktur — du behöver sällan en dyr speciallösning i det här skedet.</p>

<h3>Medelstora och stora aktörer</h3>
<p>Har du tusentals produkter och en etablerad kundbas finns det starkare skäl att investera i mer avancerade plattformar som Nosto för personalisering eller Yotpo för recensioner och lojalitet — de kräver mer resurser för implementation och löpande underhåll, men potentialen är också betydligt högre när du har volymen att mata dem med.</p>

<h3>B2B-e-handel</h3>
<p>B2B skiljer sig från konsumenthandel på sätt som gör standardlösningar för personalisering mindre relevanta: komplexa produktkonfigurationer, kundspecifika priser, längre säljcykler. Här ger AI-stöd för produktbeskrivningar och teknisk dokumentation ofta mer nytta per investerad krona än realtidspersonalisering gör. Kundtjänst-AI är fortfarande relevant, men frågorna är oftare tekniska specifikationsfrågor än "var är min order" — vilket kräver att chatboten faktiskt är tränad på er produktdokumentation, inte bara generiska e-handelsscenarion.</p>

<h3>Nischbutiker med ett smalt, specialiserat sortiment</h3>
<p>En butik med femtio noga utvalda produkter har andra behov än en generalistbutik med femtusen. Personalisering och lagerprognos ger mindre att hämta när sortimentet redan är smalt och överskådligt för en människa. Det som däremot ger mycket är produktvägledning (Octane AI-typen) om produkterna kräver förklaring, och recensioner/socialt bevis (Yotpo-typen) om varumärket bygger på förtroende snarare än pris.</p>

<h2>Svenska förhållanden — det som skiljer sig från de amerikanska guiderna</h2>

<p>Nästan alla verktyg i den här artikeln är byggda av amerikanska eller brittiska bolag, med amerikansk e-handel som förstahandsreferens. Det får praktiska konsekvenser för en svensk butik — konsekvenser som sällan nämns i leverantörens egen marknadsföring, eftersom den oftast är skriven för en amerikansk eller global publik, inte för Sverige specifikt.</p>

<h3>Betalflöden och leveransvanor</h3>
<p>Klarna, Swish och fraktleverantörer som PostNord och Instabox är inte alltid lika väl integrerade som Stripe och de amerikanska fraktbolagen i varje verktyg. Kontrollera specifikt om verktyget har en färdig koppling mot din betalnings- och fraktleverantör innan du antar att "stödjer internationella betalningar" betyder "stödjer Klarna".</p>

<h3>Svenska språket i chatbot och copy</h3>
<p>En AI-chatbot som är utmärkt på engelska kan svara stelt eller konstigt på svenska, särskilt vid sammansatta ord och artikelböjning. Testa alltid chatboten och textgenereringen på faktiska svenska kundfrågor innan lansering — inte bara på standardexemplen i verktygets egen demo.</p>

<h3>GDPR är inte valfritt</h3>
<p>Amerikanska leverantörer är ofta vaga om var data faktiskt lagras och behandlas. Som svensk näringsidkare är det ditt ansvar, inte leverantörens, att kunna visa att personuppgiftsbehandlingen är laglig. Be om ett konkret dataprocessoravtal (DPA) innan du kopplar in ett personaliseringsverktyg mot din kunddata — ett löfte i en säljpresentation räcker inte.</p>

<h3>En mindre marknad betyder mindre träningsdata</h3>
<p>Modeller som är tränade primärt på engelskspråkig, amerikansk e-handel presterar sällan lika bra direkt ur lådan på en svensk nischbutik med ett smalt sortiment. Räkna med en justeringsperiod innan AI-rekommendationer eller chatbot-svar håller samma kvalitet som i leverantörens egna exempel.</p>

<h2>Vanliga misstag vid AI-implementering i e-handel</h2>

<p>Trots att verktygen blivit mer lättillgängliga ser vi fortfarande ett antal återkommande misstag bland e-handlare som investerar i dem — oavsett om det är en enmansbutik som testar sitt första verktyg eller ett etablerat bolag som bygger ut en redan stor stack.</p>

<ul>
<li><strong>Oklar ägandestruktur för data.</strong> Många e-handlare vet inte exakt vilken data som delas med en tredjepartsleverantör och hur den används. Det skapar juridiska risker och gör GDPR-efterlevnad svårare att visa upp vid en granskning. Fråga specifikt om data lämnar EU, och be om det skriftligt — ett muntligt "ja, vi är GDPR-compliant" i en säljdemo är inte ett dokument du kan visa en tillsynsmyndighet.</li>
<li><strong>Implementering utan definierat mål.</strong> Ett verktyg köps in för att det "verkar lovande" utan att framgång definierats i förväg. Det gör det omöjligt att faktiskt utvärdera om investeringen betalade sig, och det är den vanligaste anledningen till att ett prenumerationsavtal bara förlängs av slentrian år efter år utan att någon frågar sig om det fortfarande ger valuta.</li>
<li><strong>Underskattad onboardingtid.</strong> Verktyg som lovar "igång på minuter" kräver ändå ofta datakopplingar, anpassning och inkörning innan de levererar det utlovade resultatet. Räkna med minst två till fyra veckor reell inkörningstid för något som rör personalisering eller lager, även om säljaren pratar om samma dag.</li>
<li><strong>Överdrivet förtroende för oredigerat AI-innehåll.</strong> Produkttexter och chatbotsvar som aldrig granskas kan innehålla faktafel eller en tonalitet som inte stämmer med varumärket. Granska alltid innan publicering, särskilt de första veckorna — en felaktig måttangivelse i en AI-genererad produktbeskrivning kostar mer i returer än den sparade skrivtiden var värd.</li>
<li><strong>Försummad uppföljning.</strong> En chatbot som fungerade bra vid lansering presterar sämre efter ett halvår om ingen uppdaterat dess kunskapsbas i takt med sortimentsförändringar. Samma gäller personaliseringsmodeller: de tränas på historisk data, och en kraftig sortimentsförändring (ny kategori, ny målgrupp) gör gamla mönster mindre relevanta tills modellen fått ny data att lära av.</li>
<li><strong>Att köpa bredd innan djup.</strong> Det är lockande att köpa en allt-i-ett-plattform direkt. I praktiken ger ett eller två skarpt valda, specialiserade verktyg oftast bättre resultat snabbare än en bred plattform ingen i teamet hunnit lära sig ordentligt. Bredd är ett problem du löser år två, inte månad ett.</li>
</ul>

<h2>Så vet du om verktyget faktiskt gör nytta</h2>

<p>Mät mot tre siffror, inte mot hur verktyget "känns":</p>

<ul>
<li><strong>Konverteringsgrad före och efter.</strong> Jämför samma period föregående år, inte bara föregående månad — säsongsvariation i e-handel är stor nog att dölja både verklig förbättring och verklig försämring.</li>
<li><strong>Genomsnittligt ordervärde.</strong> Särskilt relevant för merförsäljnings- och personaliseringsverktyg som Rebuy, CartHook och Nosto — det är precis den siffran de är byggda för att påverka.</li>
<li><strong>Kostnad per löst kundärende.</strong> För chatbot- och supportverktyg: räkna vad ett ärende kostade i handläggningstid innan AI och jämför mot vad det kostar nu, inklusive den tid som går åt till att rätta till ärenden boten hanterade fel.</li>
</ul>

<p>Sätt en baslinje för alla tre innan du startar en testperiod. Utan det blir utvärderingen en känsla, inte ett beslut.</p>

<p>Ett konkret exempel på hur det går fel utan baslinje: en butik inför en chatbot i november och ser konverteringsgraden gå upp i december. Är det boten, eller är det att december är den bästa säljmånaden på året för nästan alla konsumentkategorier? Utan en baslinje från samma period föregående år går det inte att skilja de två åt, och butiken riskerar att förlänga ett dyrt avtal baserat på en säsongseffekt som hade hänt oavsett.</p>

<div data-block="steps">{"title": "Så kommer du igång på en eftermiddag — utan att köpa något", "steps": [
  {"title": "Kartlägg var tiden faktiskt går åt idag", "text": "Räkna ihop timmar per vecka på produkttexter, kundservicefrågor och manuell lagerplanering. Det avgör vilken kategori i den här artikeln som ger mest tillbaka."},
  {"title": "Testa ett generalistverktyg på en befintlig uppgift", "text": "Ta tio produkter och skriv beskrivningar med ChatGPT eller Claude utifrån din riktiga produktdata. Kostar ingenting och visar direkt om kvaliteten håller.", "href": "/ai-verktyg/chatgpt"},
  {"title": "Sätt baslinjesiffrorna innan du testar något betalt", "text": "Konverteringsgrad, genomsnittligt ordervärde, tid per kundärende — exporterat från din egen statistik, inte från verktygets försäljningsmaterial."},
  {"title": "Välj en kategori, inte en plattform", "text": "Chatbot, personalisering eller e-post — välj det område där tidskartläggningen i steg 1 visade störst läckage, och testa ett verktyg från topplistan i det avsnittet."},
  {"title": "Utvärdera mot baslinjen efter minst fyra veckor", "text": "Kortare än det och säsongsbrus gör resultatet opålitligt."}
]}</div>

<p>Vilken butik du driver avgör vilken av de här kategorierna som ger snabbast utslag. En nischad B2C-butik med stort återköp vinner oftast mest på e-post och lojalitet. En butik med brett, förvirrande sortiment vinner mest på produktvägledning och chatbot. Ingen av dem behöver börja med det dyraste verktyget på listan.</p>

<p>Och om inget av det ovan känns akut just nu: det är också ett giltigt svar. Inte varje butik behöver fem AI-verktyg parallellt. En butik som redan har god lönsamhet, nöjda kunder och en kundservice som hinner med vinner sällan mycket på att lägga till ett lager AI ovanpå något som redan funkar. Problemet AI löser bäst är ett verkligt, mätbart läckage — inte avsaknaden av ett modeord i verksamhetsbeskrivningen.</p>

<p>Det här fältet rör sig fort — Shopifys och WooCommerces inbyggda AI-funktioner har redan ätit sig in på funktioner som för två år sedan krävde ett fristående verktyg, och det kommer fortsätta. Innan du binder dig till en dyr plattform, fråga dig om det du betalar för redan finns inbyggt i det du har.</p>

<p>Den röda tråden genom hela den här artikeln är egentligen enkel, även om listan med verktygsnamn ser lång ut: börja med problemet, inte med verktyget. Varje kategori ovan löser ett specifikt läckage i din butik — tid som går åt till repetitiva kundfrågor, ordervärde som läcker i kassan, lagerbeslut som bygger på gissningar snarare än data. Den butik som vinner mest på AI 2026 är sällan den som skaffar flest verktyg, utan den som vet exakt vilket läckage den tätar först.</p>
`.trim();

const faq = [
  {
    question: 'Vilket AI-verktyg för e-handel passar bäst för Shopify-butiker?',
    answer: 'Shopify AI är inbyggt och kräver ingen extra integration, men fristående verktyg som Rebuy (merförsäljning i kassan) eller Klaviyo AI (e-post/SMS) kombineras ofta med Shopify för funktioner plattformen inte täcker själv.',
  },
  {
    question: 'Kan AI skriva produktbeskrivningar som rankar bra i Google?',
    answer: 'AI ger ett bra textutkast snabbt, men beskrivningen behöver fortfarande innehålla verkliga, specifika produktdetaljer. En generisk AI-text som inte skiljer sig från konkurrentens AI-text presterar sällan bra i sökresultat.',
  },
  {
    question: 'Lönar sig AI-kundservice för en liten webbutik?',
    answer: 'Ja, även vid låg volym. Ett verktyg som Tidio hanterar enkla, repetitiva frågor (leveranstider, returer, lagerstatus) dygnet runt och lämnar bara de komplexa ärendena till en människa.',
  },
  {
    question: 'Kan jag bygga en egen e-handelssajt med AI i stället för att använda Shopify?',
    answer: 'Ja. Verktyg som Lovable och Bolt.new genererar en fungerande webbapp från en textbeskrivning, och Claude Code kodar och itererar i en riktig kodbas om du vill äga allt själv. Nackdelen är att du också äger drift, säkerhet och underhåll som Shopify annars sköter åt dig — värt det bara om du har ett genuint behov en färdig plattform inte täcker.',
  },
  {
    question: 'Behöver jag flera AI-verktyg eller räcker en allt-i-ett-plattform?',
    answer: 'I praktiken ger ett par skarpt valda, specialiserade verktyg oftast bättre resultat än en bred plattform. Börja med det område där du har mest att vinna (ofta kundservice eller e-post) i stället för att köpa en plattform som ska lösa allt på en gång.',
  },
  {
    question: 'Är AI-personalisering värt det för en liten butik med lite trafik?',
    answer: 'Sällan ensamt. Verktyg som Nosto behöver tillräcklig datamängd för att modellerna ska hitta mönster — en butik med låg trafik och få återkommande kunder ser inte samma effekt som en etablerad aktör med rik historisk data. Börja i stället med quiz-baserad vägledning (Octane AI) som fungerar även vid lägre volym.',
  },
];

async function main() {
  const row = {
    slug: 'basta-ai-for-e-handel-2026',
    title: 'Bästa AI-verktygen för e-handel 2026 — hela stacken, inte bara chatboten',
    excerpt: 'AI för e-handel är inte ett verktyg, det är en stack genom hela köpresan. En genomgång sorterad efter var i din butik varje kategori faktiskt gör skillnad — från chatbot och personalisering till produktbilder, e-post och att koda en helt egen butik i stället för Shopify eller Wix.',
    category: 'teknik-modeller',
    tags: ['E-handel', 'AI-verktyg', 'Shopify', 'WooCommerce', 'Guide'],
    type: 'post',
    parent_slug: null,
    affiliate_url: null,
    published_at: null,
    author_slug: 'nicklas-hallberg',
    seo_title: 'Bästa AI för e-handel 2026 — hela verktygsstacken',
    seo_description: 'AI för e-handel genom hela köpresan 2026: chatbot, personalisering, produktbilder, e-post och att koda en egen butik — vad som faktiskt fungerar och för vem.',
    path: '/basta-ai-for-e-handel-2026',
    content_mdx: content,
    faq,
  };

  // Rad-nivå-triggern 0016 blockerar varje INSERT mot en redan använd titel —
  // även den som uppstår internt i upsert()'s ON CONFLICT-väg. Uppdatera
  // explicit om raden redan finns, annars sätt in den.
  const { data: existing } = await db.from('articles').select('id').eq('slug', row.slug).maybeSingle();
  const { error } = existing
    ? await db.from('articles').update(row).eq('slug', row.slug)
    : await db.from('articles').insert(row);
  if (error) {
    console.error('FEL:', error.message);
    process.exit(1);
  }
  console.log('OK (utkast skapat/uppdaterat): /basta-ai-for-e-handel-2026');
}

main();
