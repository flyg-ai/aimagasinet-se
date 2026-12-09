/**
 * 7 recensionssidor för AI-inredningsverktyg, för att göra
 * /ai-verktyg/inredning till en riktig topplista. parent_slug='inredning'
 * (syntetisk) — samma mönster som produktbilder/foto-bildredigering-batcherna.
 * Fakta verifierade mot leverantörernas egna hemsidor/prissidor 2026-12-09
 * (se lib/category-hub-tools-inredning.ts för källnoter).
 *
 * Omskriven 2026-12-09, andra versionen — första draften var för tunn och
 * mallad (jämförd mot /ai-verktyg/cursor-ai/ och /basta-ai-seo-verktyg-2026/
 * som kvalitetsreferens). Denna version har konkreta flödesbeskrivningar,
 * namngivna jämförelser mot andra verktyg i listan, uttalade svagheter med
 * detaljer, och egen FAQ per verktyg. Inga påstådda "vi testade X"-claims
 * där det inte är sant — flöden beskrivs som "så fungerar det", grundat i
 * leverantörens egen dokumentation, inte som genomförda redaktionella tester.
 *
 * published_at=null — väntar på granskning + bild (publicering pausad).
 *
 *   npx tsx scripts/seed-inredning-reviews.ts
 */
import { config as loadEnv } from 'dotenv';
import { createClient } from '@supabase/supabase-js';

loadEnv({ path: '.env.local' });

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const PARENT_SLUG = 'inredning';

type ReviewRow = { slug: string; title: string; content_mdx: string; faq: { question: string; answer: string }[] };

const reviews: ReviewRow[] = [
  {
    slug: 'interior-ai',
    title: 'Interior AI',
    content_mdx: `<p><strong>Betyg: 8,1/10</strong></p>
<h2>Interior AI recension 2026 — ett verktyg, fem olika jobb</h2>

<p>De flesta AI-inredningsverktyg gör en sak. Interior AI (interiorai.com) har byggt ut samma grundteknik till fem: redesign av ett existerande rum, virtuell home staging av ett tomt, exteriör- och trädgårdsdesign, skiss- eller SketchUp-fil till fotorealistisk bild, och en walkthrough-video av slutresultatet. Frågan är inte om verktyget kan mer — det kan det, tydligt — utan om du behöver mer än ett av de fem jobben.</p>

<h2>Vad gör Interior AI faktiskt?</h2>
<p>Grundflödet är det samma som hos konkurrenterna: ladda upp ett foto, välj rumstyp och stil, vänta ungefär 25 sekunder, få en fotorealistisk version tillbaka. Det som skiljer Interior AI åt är vad som händer runt det. Samma motor går att rikta mot en helt tom bostad (staging), mot en husfasad eller trädgård istället för ett rum, eller mot en handritad skiss eller en exporterad SketchUp-fil som underlag i stället för ett foto. På Premium-nivån och uppåt går den färdiga bilden dessutom att göra till en rörlig genomgång — en walkthrough-video eller en VR-upplevelse, inte bara en stillbild att skicka runt.</p>

<p>Ett konkret exempel på hur det hänger ihop i praktiken: en mäklare med en tom bostad fotograferar varje rum, kör dem genom staging-läget, och skickar sedan samma set av bilder vidare till walkthrough-funktionen för att få en video att lägga i annonsen — allt inom samma prenumeration, utan att byta verktyg mellan stegen. Hos en konkurrent som <a href="/ai-verktyg/collov-ai">Collov AI</a>, som är mer specialiserat på just staging, får du en liknande videofunktion men inte skiss-till-render eller exteriördesign på samma sätt.</p>

<h2>Var det brister</h2>
<p>Det tydligaste problemet är att det inte finns något att testa innan du betalar — ingen gratisnivå, ingen provperiod. Det ställer Interior AI i konstrast mot <a href="/ai-verktyg/spacely-ai">Spacely AI</a>, som ger 40 gratiskrediter utan krav på kreditkort, eller <a href="/ai-verktyg/reimagine-home">REimagine Home</a>, som ger fem gratis designer med samma AI som betalplanerna. Du får alltså ta leverantörens ord för att verktyget levererar vad det lovar innan du lägger minst 29 dollar i månaden (vid årsbetalning).</p>

<p>Det andra att väga in är priset relativt vad du faktiskt kommer använda. Betalar du för Premium eller Ultra för att få staging, video och VR, men använder i praktiken bara den enklaste redesign-funktionen en gång i veckan, betalar du för kapacitet du inte nyttjar. Den som bara vill redesigna enstaka rumsfoton har sannolikt mer nytta av ett smalare, billigare verktyg som RoomGPT.</p>

<h2>Så ser ett typiskt stagingflöde ut, steg för steg</h2>
<ol>
<li><strong>Fotografera varje rum i den tomma bostaden.</strong> Raka vinklar och jämn belysning ger ett märkbart bättre resultat än mörka eller sneda bilder.</li>
<li><strong>Välj staging-läget och en stil per rum.</strong> Olika rum kan få olika stil — ett vardagsrum i varm skandinavisk stil, ett kontor mer minimalistiskt.</li>
<li><strong>Generera och granska.</strong> Resultatet landar på runt 25 sekunder per bild; uppenbart fel möblering eller skala går att generera om.</li>
<li><strong>Kör samma bildserie genom walkthrough-funktionen (Premium och uppåt).</strong> Resultatet blir en sammanhängande video snarare än lösa stillbilder.</li>
<li><strong>Exportera till annonsen.</strong> Både stillbilder och video laddas ner i den upplösning bostadsportalen kräver.</li>
</ol>

<p>Hela kedjan — från tomt rum till en färdig video i annonsen — görs alltså utan att lämna verktyget, vilket är precis den typ av sammanhängande flöde som gör Interior AI mer värt sitt pris för en mäklare med återkommande objekt än för någon som bara vill testa en enskild idé.</p>

<h2>Priset i detalj</h2>
<p>Tre nivåer: Pro för 49 dollar i månaden (29 dollar/mån vid årsbetalning, 349 dollar/år), med 1 000 designer per månad och upp till fyra parallella rum. Premium för 99 dollar i månaden (49 dollar/mån årsvis, 599 dollar/år) lägger till staging, uppskalning, walkthrough-video och VR. Ultra för 199 dollar i månaden (99 dollar/mån årsvis, 1 199 dollar/år) höjer taket till 25 000 designer per månad och ger en egen renderingsserver, riktat mot byråer och team med hög volym snarare än en enskild användare.</p>

<p>Kommersiell licens ingår redan på Pro, lägsta nivån — vilket betyder att en inredningsbyrå eller mäklare kan använda verktyget direkt i kundarbete utan att behöva uppgradera bara för rättigheterna.</p>

<h2>Vem ska faktiskt välja Interior AI?</h2>
<p>Den som har användning för minst två av de fem funktionerna regelbundet — säg staging och walkthrough-video tillsammans, eller interiör och exteriör i samma uppdrag. Är ditt behov smalare — bara redesign av enstaka rum — finns billigare och enklare alternativ i den här jämförelsen som gör exakt den uppgiften utan att du betalar för resten.</p>

<p>Breddfunktionerna är också mest värda för den som fakturerar kunder för resultatet, inte för en privatperson som experimenterar med sitt eget hem en gång inför en renovering. Prislappen och avsaknaden av gratisnivå pekar tydligt i samma riktning: det här är ett verktyg byggt för att betala sig över en hel kundbas, inte för ett enskilt projekt.</p>`,
    faq: [
      { question: 'Har Interior AI en gratis provperiod?', answer: 'Nej. Till skillnad från Spacely AI och REimagine Home finns ingen gratisnivå eller provperiod — du behöver teckna Pro-planen (från 29 dollar/mån vid årsbetalning) för att testa verktyget.' },
      { question: 'Kan Interior AI göra mer än att redesigna ett rum?', answer: 'Ja. Utöver rumsredesign erbjuder det virtuell home staging av tomma bostäder, exteriör- och trädgårdsdesign, skiss/SketchUp-till-render, samt walkthrough-video och VR på Premium-nivån och uppåt.' },
      { question: 'Ingår kommersiell licens?', answer: 'Ja, redan på den billigaste Pro-nivån — relevant för mäklare och inredningsbyråer som vill använda bilderna direkt i kundarbete eller annonser.' },
      { question: 'Hur snabbt genereras en bild?', answer: 'Enligt leverantören omkring 25 sekunder per bild, i linje med andra ledande verktyg i kategorin.' },
    ],
  },
  {
    slug: 'roomgpt',
    title: 'RoomGPT',
    content_mdx: `<p><strong>Betyg: 7,5/10</strong></p>
<h2>RoomGPT recension 2026 — det enklaste sättet att testa en ny stil</h2>

<p>RoomGPT (roomgpt.io) har enligt egen uppgift över fyra miljoner användare, och det är lätt att förstå varför: det gör exakt en sak, och gör den utan krav på konto, inlärning eller förklaring. Ladda upp ett rumsfoto, välj en stil, vänta, få tillbaka förslag. Det är hela produkten.</p>

<h2>Vad gör RoomGPT faktiskt?</h2>
<p>RoomGPT tar ett uppladdat foto av ett rum och genererar en eller flera omdesignade versioner utifrån en vald stil — skandinaviskt, modernt, bohemiskt, och ett antal andra färdiga teman. Det finns ingen funktion för att möblera ett tomt rum (staging), ingen planritning, ingen exteriördesign. Verktyget konkurrerar inte med <a href="/ai-verktyg/interior-ai">Interior AI</a> eller <a href="/ai-verktyg/reimagine-home">REimagine Home</a> på bredd — det konkurrerar på hur lite det kräver av dig innan du ser ett resultat.</p>

<p>Ett typiskt användningsfall: du funderar på att måla om vardagsrummet och byta soffa, men är osäker på om en varmare eller kallare färgskala funkar bäst. Istället för att gissa laddar du upp ett foto, kör det genom två eller tre stilar, och har på några minuter ett visuellt facit att utgå från innan du handlar färg eller möbler — utan att behöva lära dig ett nytt gränssnitt eller skapa ett konto i förväg.</p>

<h2>Var det brister</h2>
<p>Den mest konkreta svagheten, och ovanlig i den här jämförelsen: RoomGPT visar inte sina priser öppet. Varje annat verktyg i listan — Interior AI, Spacely AI, REimagine Home, Collov AI, även Planner 5Ds gratisnivå — publicerar minst ett grundpris på sin offentliga hemsida. RoomGPT kräver att du loggar in eller startar ett flöde i appen innan kostnaden för fortsatt bruk visas. Det gör verktyget svårt att räkna på i förväg, vilket är ett reellt problem om du planerar att använda det regelbundet snarare än en enda gång.</p>

<p>Den andra, mer strukturella begränsningen är bredden. Har du väl bestämt dig för en stil och vill gå vidare — möblera ett tomt rum för en annons, eller hitta faktiska möbler att köpa som matchar resultatet — finns ingen inbyggd väg vidare i RoomGPT. Du behöver ett annat verktyg för nästa steg, vilket inte är ett problem om du bara ville ha inspiration, men blir ett om du förväntade dig en helhetslösning.</p>

<h2>Så ser ett typiskt flöde ut, steg för steg</h2>
<ol>
<li><strong>Fotografera rummet.</strong> Inget konto krävs för att komma igång med själva flödet.</li>
<li><strong>Välj en stil ur listan.</strong> Skandinaviskt, modernt, bohemiskt och liknande färdiga teman, inte en fri textprompt.</li>
<li><strong>Generera förslaget.</strong> Du får en eller flera omdesignade versioner av samma rum tillbaka.</li>
<li><strong>Jämför mot originalet.</strong> Verktyget sparar inget facit automatiskt — ladda ner de versioner du vill kunna visa upp senare, till exempel inför ett möbelköp.</li>
</ol>

<p>Det kortfattade flödet är hela poängen. Vill du däremot ändra en enda detalj — bara byta soffan, behålla allt annat — finns ingen inbyggd väg att göra det utan att generera om hela bilden på nytt och riskera att annat i rummet också förändras. Där vinner <a href="/ai-verktyg/spacely-ai">Spacely AI</a>:s Point-and-Edit tydligt i jämförelse, om just den kontrollen är viktig för dig.</p>

<h2>Priset i detalj</h2>
<p>Fri provanvändning finns, men exakta siffror för fortsatt bruk visas först i det inloggade flödet, inte på den publika marknadsföringssidan. Räkna med att behöva testa gratisflödet själv innan du vet vad en eventuell fortsatt prenumeration eller kreditpaket faktiskt kostar — och väg in det mot ett alternativ som Spacely AI, som ger ett konkret, publicerat antal gratiskrediter (40) utan den osäkerheten.</p>

<h2>Vem ska faktiskt välja RoomGPT?</h2>
<p>Den som vill ha ett snabbt, engångsmässigt facit inför en kommande renovering eller möbelinköp, och inte planerar att bygga ett löpande arbetsflöde runt verktyget. För den användningen är det fortfarande svårt att hitta något enklare. Den som behöver staging, produktmatchning eller planritningar — eller som vill veta exakt vad en månad kommer kosta innan de börjar — hittar bättre svar hos någon av de andra sex verktygen i den här jämförelsen.</p>`,
    faq: [
      { question: 'Är RoomGPT gratis?', answer: 'Det finns fri provanvändning, men exakta priser för fortsatt bruk visas först när du loggat in och startat ett flöde i appen — inte öppet på den publika hemsidan.' },
      { question: 'Kan RoomGPT möblera ett tomt rum (home staging)?', answer: 'Nej. RoomGPT redesignar bara rum som redan har möbler i sig, utifrån en vald stil. För staging av tomma rum, se REimagine Home eller Collov AI.' },
      { question: 'Behöver jag ett konto för att testa RoomGPT?', answer: 'Grundflödet är byggt för att vara så friktionsfritt som möjligt — det är en av verktygets tydligaste styrkor jämfört med mer proffsinriktade alternativ som kräver mer uppsättning.' },
      { question: 'Hur skiljer sig RoomGPT från Interior AI?', answer: 'RoomGPT gör bara rumsredesign från ett foto. Interior AI gör samma grundsak men lägger till staging, exteriördesign, skiss-till-render och walkthrough-video — till ett betydligt högre pris och utan gratisnivå.' },
    ],
  },
  {
    slug: 'spacely-ai',
    title: 'Spacely AI',
    content_mdx: `<p><strong>Betyg: 8,4/10</strong></p>
<h2>Spacely AI recension 2026 — redigera renderingen, inte bara generera en ny</h2>

<p>De flesta AI-inredningsverktyg löser "visa mig en ny version" genom att generera om hela bilden varje gång. Spacely AI (spacely.ai) löser ett annat, mer praktiskt problem: hur du justerar en specifik detalj i en rendering du redan är nöjd med — utan att allt annat i bilden förändras på vägen.</p>

<h2>Vad gör Spacely AI faktiskt?</h2>
<p>Grundflödet börjar som hos konkurrenterna: en skiss, en 3D-modell eller ett rumsfoto blir en fotorealistisk rendering. Skillnaden syns i nästa steg. Med funktionen Point-and-Edit klickar du på ett specifikt objekt i den färdiga bilden — säg stolen i hörnet — och ändrar bara den, istället för att skriva en ny prompt och chansa på att resten av rummet ser likadant ut som förra försöket. Edit-, Lighting- och Furnish-lägena fungerar på samma princip applicerat på ljussättning respektive möblering.</p>

<p>Ett konkret scenario där det här spelar roll: en inredare presenterar ett förslag för en kund, kunden gillar helheten men vill se en annan soffa och varmare ljussättning. Med ett verktyg som genererar om hela bilden från en ny prompt är resultatet oförutsägbart — golv, väggfärg och övriga möbler kan subtilt förändras på vägen. Med Point-and-Edit justerar du bara det kunden faktiskt bad om. Lägg till Team Canvas, en realtidsyta där flera personer kan arbeta i samma projekt samtidigt, och SketchUp-integrationen för att importera en modell direkt istället för att börja om från ett foto, och det blir tydligt att verktyget är byggt för en process med flera iterationer och flera inblandade — inte för en enskild, engångsmässig bild.</p>

<h2>Var det brister</h2>
<p>Spacely AI:s mest konkreta svaghet är att de betalda nivåerna — Personal, Studio, Agency — inte har publicerade priser. Du ser bara att Personal är tänkt för en användare, Studio för upp till två och Agency för upp till fem, och måste kontakta säljteamet för en faktisk siffra. Det är ett ovanligt otydligt upplägg jämfört med till exempel <a href="/ai-verktyg/collov-ai">Collov AI</a>, som anger exakta dollarbelopp per nivå rakt på sin prissida.</p>

<p>Gränssnittet är också tydligt mer avancerat än konkurrenternas. Om du bara vill testa en snabb idé på ditt eget vardagsrum en gång är RoomGPTs enkla, stilval-och-generera-flöde snabbare att komma in i. Spacely AI:s styrka — kontroll över detaljer, samarbete, filintegrationer — är samtidigt en tröskel för den som inte behöver något av det.</p>

<h2>Så ser ett typiskt redigeringsflöde ut, steg för steg</h2>
<ol>
<li><strong>Importera underlaget.</strong> Ett rumsfoto, en 3D-modell, eller en SketchUp-fil direkt via plugin.</li>
<li><strong>Generera en första rendering.</strong> Utgångsbilden fungerar som bas för allt efterföljande arbete.</li>
<li><strong>Peka ut en detalj med Point-and-Edit.</strong> Klicka på exakt den soffa, vägg eller lampa som ska ändras.</li>
<li><strong>Justera ljus, möbler eller material i respektive läge.</strong> Resten av bilden lämnas orörd under justeringen.</li>
<li><strong>Dela projektet i Team Canvas.</strong> En kollega eller kund kan kommentera och justera vidare i realtid, utan att skicka filer fram och tillbaka.</li>
</ol>

<p>Det är just steg tre och fyra — peka och justera, snarare än generera om från noll — som gör Spacely AI till ett annat verktyg i praktiken än <a href="/ai-verktyg/roomgpt">RoomGPT</a>, trots att båda i grunden producerar en fotorealistisk bild av ett rum.</p>

<h2>Priset i detalj</h2>
<p>Gratis för alltid: 40 provkrediter, full funktionsåtkomst, högupplöst nedladdning, kommersiell licens och ingen vattenstämpel, utan krav på kreditkort — en av de mest generösa gratisnivåerna i hela jämförelsen. Education kostar 30 dollar i månaden mot ett verifierat akademiskt mejl och ger 1 500 krediter per månad. Krediter för uppköp till befintliga prenumeranter kostar 9 dollar för 200, 35 dollar för 1 000 eller 150 dollar för 5 000, och går inte ut — vilket gör dem mer flexibla än ett abonnemang du måste fylla varje månad för att få valuta för pengarna.</p>

<h2>Vem ska faktiskt välja Spacely AI?</h2>
<p>Inredare, arkitekter och mäklare som behöver gå fram och tillbaka på ett förslag innan det är klart — inte den som bara vill se en engångsbild. Den genuint användbara gratisnivån gör det också till ett rimligt förstaval även för en privatperson som vill testa något mer kontrollerat än RoomGPTs enkla stilbyte, utan att betala innan de vet om verktyget passar.</p>`,
    faq: [
      { question: 'Är Spacely AI:s gratisnivå faktiskt användbar, eller bara en begränsad demo?', answer: 'Den är ovanligt generös för kategorin: 40 krediter, full funktionsåtkomst, högupplöst nedladdning, kommersiell licens och ingen vattenstämpel, utan krav på kreditkort.' },
      { question: 'Vad kostar Spacely AI:s betalda nivåer?', answer: 'Det anges inte öppet. Personal, Studio och Agency (1, upp till 2 respektive upp till 5 platser) prissätts på begäran efter kontakt med säljteamet. Education kostar 30 USD/mån för 1 500 krediter.' },
      { question: 'Vad är Point-and-Edit?', answer: 'En funktion som låter dig klicka på ett specifikt objekt i en färdig rendering — till exempel en stol — och ändra bara det, i stället för att generera om hela bilden och riskera att annat i scenen också förändras.' },
      { question: 'Passar Spacely AI för samarbete i team?', answer: 'Ja — Team Canvas är en realtidsyta där flera personer kan arbeta i samma projekt samtidigt, vilket är ovanligt bland de rena konsumentverktygen i den här jämförelsen.' },
    ],
  },
  {
    slug: 'reimagine-home',
    title: 'REimagine Home',
    content_mdx: `<p><strong>Betyg: 8,0/10</strong></p>
<h2>REimagine Home recension 2026 — från genererad bild till faktiskt köp</h2>

<p>De flesta AI-stagingverktyg stannar vid en snygg bild. REimagine Home (reimaginehome.ai) går ett steg längre: den genererade designen matchas mot riktiga, köpbara möbler, vilket betyder att en mäklare eller köpare kan gå direkt från bild till beställning utan att själv leta upp vad som faktiskt syns i rummet.</p>

<h2>Vad gör REimagine Home faktiskt?</h2>
<p>Grundfunktionen är home staging och redesign av bostadsfoton, inklusive exteriörer och landskap. Det som gör verktyget annorlunda är arbetsflödet runt det. En konversationsbaserad funktion låter dig be AI:n justera specifika detaljer i text — "byt väggfärg till ljusgrå", "byt ut stolen" — och den typen av finjustering drar inga krediter alls. Krediter går först åt när du landar på en version du faktiskt vill behålla som en färdig rendering.</p>

<p>Ett konkret scenario: en mäklare fotograferar en tom tvårumslägenhet inför visning. Istället för att generera fem fulla renderingar för att hitta rätt känsla — vilket snabbt äter upp en begränsad kreditpott — förhandlar mäklaren fram rätt look genom gratis textjusteringar, och "låser" bara den slutgiltiga versionen som en riktig rendering. På Pro-nivån och uppåt kan mäklaren sedan skicka med länkar till de faktiska möbler som syns i bilden, så att en intresserad köpare direkt kan se vad soffan eller bordet kostar att beställa — ett steg ingen av de andra sex verktygen i den här jämförelsen erbjuder på samma sätt.</p>

<h2>Var det brister</h2>
<p>Lägsta betalnivån, Essential för 19 dollar i månaden, ger bara 30 krediter. Det räcker inte långt om du jobbar med flera rum i samma lägenhet eller testar flera stilar — fyra rum i två stilar är redan åtta krediter, och det är innan du räknat med omtagningar. Den gratisbaserade konversationsjusteringen mildrar problemet eftersom den inte drar krediter, men den som vill generera många färdiga renderingar varje månad hamnar sannolikt på Pro (36 dollar/mån, 200 krediter) snarare än Essential i praktiken.</p>

<p>Verktyget är också tydligt riktat mot den engelskspråkiga, primärt amerikanska bostadsmarknaden — produktmatchningen mot köpbara möbler är mest relevant där det faktiska köpflödet och sortimentet finns representerat. Jämfört med <a href="/ai-verktyg/collov-ai">Collov AI</a>, som är tydligare mäklarfokuserat rakt igenom med funktioner som en AI-listningsagent, känns REimagine Home mer som ett allmänt stagingverktyg som också råkar lösa produktmatchning väl.</p>

<h2>Så ser ett typiskt stagingflöde ut, steg för steg</h2>
<ol>
<li><strong>Fotografera den tomma bostaden.</strong> Rum för rum, med jämn belysning där det går.</li>
<li><strong>Be AI:n justera i text, gratis.</strong> "Lägg en ljusgrå matta", "byt soffan mot något mer neutralt" — ingen av dessa drag krediter.</li>
<li><strong>Förhandla fram rätt känsla innan något kostar något.</strong> Upprepa steg två tills resultatet känns rätt för just den bostaden och målgruppen.</li>
<li><strong>Lås den slutgiltiga versionen som en riktig rendering.</strong> Först här dras en kredit från kontot.</li>
<li><strong>Lägg till produktlänkar (Pro och uppåt).</strong> Köpare som gillar en specifik soffa eller matta i bilden kan klicka vidare direkt till produkten.</li>
</ol>

<p>Ordningen spelar roll: den som genererar en full rendering för varje liten justering — vilket är standardflödet hos till exempel <a href="/ai-verktyg/collov-ai">Collov AI</a> — bränner krediter snabbare än den som förhandlar fram rätt känsla gratis i text först och bara "låser" resultatet en gång per rum.</p>

<h2>Priset i detalj</h2>
<p>Fyra nivåer, verifierade direkt på leverantörens egen prissida: Essential 19 dollar/mån (30 krediter), Pro 36 dollar/mån (200 krediter, markerad som mest populär), Advanced 59 dollar/mån (400 krediter) och Agency 119 dollar/mån (900 krediter). Alla nya användare får fem gratis designer med samma AI-kvalitet som betalplanerna, utan krav på kreditkort — ett tydligt sätt att utvärdera verktyget innan man binder sig.</p>

<h2>Vem ska faktiskt välja REimagine Home?</h2>
<p>Mäklare och inredare som vill kunna visa upp en färdig design och sedan direkt länka vidare till det en kund faktiskt kan beställa, snarare än att leverera en inspirationsbild och lämna resten åt mottagaren. Den gratisbaserade konversationsjusteringen gör det också till ett rimligt val för den som vill experimentera mycket innan de bränner krediter på en slutgiltig version.</p>`,
    faq: [
      { question: 'Vad gör REimagine Home annorlunda jämfört med andra stagingverktyg?', answer: 'Den matchar den genererade designen mot riktiga, köpbara möbler — en köpare eller mäklare kan gå direkt från bild till beställning, vilket inte är standard i kategorin.' },
      { question: 'Kostar det krediter att finjustera en design?', answer: 'Nej. Konversationsbaserade justeringar i text (byt väggfärg, byt möbel) är gratis och drar inga krediter — bara den slutgiltiga, "låsta" renderingen gör det.' },
      { question: 'Räcker lägsta nivån (Essential, 30 krediter) för löpande bruk?', answer: 'Troligen inte om du jobbar med flera rum eller flera bostadsobjekt per månad. Pro (36 USD/mån, 200 krediter) är ett rimligare golv för regelbunden användning.' },
      { question: 'Finns en gratisnivå?', answer: 'Ja — fem gratis designer med samma AI-kvalitet som betalplanerna, utan krav på kreditkort.' },
    ],
  },
  {
    slug: 'collov-ai',
    title: 'Collov AI',
    content_mdx: `<p><strong>Betyg: 8,2/10</strong></p>
<h2>Collov AI recension 2026 — det mäklarverktyg som faktiskt visar sina priser</h2>

<p>Av de sju verktygen i den här jämförelsen är Collov AI (collov.ai) det enda där du kan läsa exakt vad varje nivå kostar och exakt hur många foton den täcker, utan att kontakta något säljteam eller logga in först. Det låter som en liten detalj tills du jämfört det mot resten av kategorin.</p>

<h2>Vad gör Collov AI faktiskt?</h2>
<p>Kärnfunktionen är virtuell möblering av tomma bostadsannonser — samma grundproblem som <a href="/ai-verktyg/reimagine-home">REimagine Home</a> löser, men med en tydligare, mer renodlad mäklarinriktning. Utöver själva stagingen ingår möbelborttagning och bildförbättring, säsongs- och skymningsredigeringar (byt en bild tagen en grå novemberdag till att se ut som en solig vårdag), 3D-staging, och på de högre nivåerna 360°-panoramor och virtuella rundturer.</p>

<p>Ett konkret scenario som visar skillnaden mot renare bildverktyg: en mäklare tar emot en lägenhet fotograferad en mulen dag, med kvarglömda möbler från den tidigare hyresgästen. Istället för att boka en ombokning av fotografering kör mäklaren bilderna genom möbelborttagning, byter ljuset till en varmare säsongskänsla, möblerar rummen virtuellt, och lägger — om de har Premium-nivån eller högre — till en 360°-rundtur i annonsen. Allt det inom en och samma plattform, med ett pris man kände till i förväg.</p>

<h2>Var det brister</h2>
<p>Ingen permanent gratisnivå finns — bara en begränsad provversion med vattenstämpel. Det skiljer Collov AI från REimagine Home, som ger fem riktiga gratisdesigner utan vattenstämpel, och gör det svårare att utvärdera Collov AI fullt ut innan man betalar.</p>

<p>Priset skalar också direkt med antal foton: Standard (19 dollar/mån) ger 60 krediter, vilket är en handfull lägenheter per månad för en frilansmäklare men otillräckligt för en byrå med många parallella objekt. Den byrån hamnar snabbt på Premium (79 dollar/mån, 263 krediter) eller Enterprise (127 dollar/mån, 526 krediter plus 0,24 dollar per extra foto) — och vid riktigt hög volym kan den per-foto-avgiften på Enterprise bli en påtaglig extra kostnad utöver grundabonnemanget.</p>

<h2>Så ser ett typiskt stagingflöde ut, steg för steg</h2>
<ol>
<li><strong>Ladda upp bilderna från visningen.</strong> Även bilder med kvarglömda möbler eller dåligt väder fungerar som underlag.</li>
<li><strong>Kör möbelborttagning om det behövs.</strong> Rensa bort det som inte ska synas innan möbleringen läggs till.</li>
<li><strong>Justera ljus eller säsong.</strong> Byt en bild tagen en mulen dag till att se ut som en ljus vårdag.</li>
<li><strong>Möblera rummet virtuellt.</strong> Resultatet räknas som en av foto-krediterna i din plan.</li>
<li><strong>Lägg till en 360°-rundtur (Premium och uppåt).</strong> Ett extra lager för annonser som ska kunna visas interaktivt, inte bara som stillbilder.</li>
</ol>

<p>Att obegränsad omgenerering ingår redan på Standard-nivån betyder att steg två till fyra kan upprepas tills resultatet är rätt, utan att det kostar en extra kredit — bara den slutgiltiga nedladdningen räknas, vilket skiljer Collov AI från till exempel <a href="/ai-verktyg/interior-ai">Interior AI</a>, där varje ny generering är en ny kostnad.</p>

<h2>Priset i detalj</h2>
<p>Fyra nivåer, verifierade direkt på leverantörens prissida: Standard 19 dollar/mån (60 foto-krediter, 228 dollar/år vid årsbetalning), Advanced 49 dollar/mån (150 krediter, 588 dollar/år), Premium 79 dollar/mån (263 krediter, 948 dollar/år) och Enterprise 127 dollar/mån (526 krediter, 1 524 dollar/år, plus 0,24 dollar per foto utöver det samt API-åtkomst). Obegränsad omgenerering ingår redan på Standard, vilket betyder att du kan finjustera en bild flera gånger inom samma kredit — bara den slutgiltiga nedladdningen räknas.</p>

<h2>Vem ska faktiskt välja Collov AI?</h2>
<p>Mäklare och fastighetsbyråer som vill veta exakt vad en månad kommer kosta innan de tecknar något, och som har återkommande behov av att stagea tomma annonser snarare än ett enstaka objekt. De specialiserade tilläggen — 360°-rundturer, AI-listningsagent, API — gör det mindre relevant för en privatperson som bara vill designa om sitt eget hem; den användaren har mer att hämta hos Spacely AI eller RoomGPT.</p>`,
    faq: [
      { question: 'Vad kostar Collov AI?', answer: 'Fyra nivåer: Standard 19 USD/mån (60 foto-krediter), Advanced 49 USD/mån (150), Premium 79 USD/mån (263) och Enterprise 127 USD/mån (526 krediter plus 0,24 USD per extra foto). Priserna är verifierade direkt på leverantörens prissida.' },
      { question: 'Finns en gratisnivå?', answer: 'Ingen permanent gratisnivå — bara en begränsad provversion med vattenstämpel på utskrivna bilder.' },
      { question: 'Vad är skillnaden mot REimagine Home?', answer: 'Collov AI har tydligare, öppet publicerade priser och mäklarspecifika tillägg som 360°-rundturer och en AI-listningsagent. REimagine Home matchar istället designen mot riktiga, köpbara möbler — ett annat fokus.' },
      { question: 'Kan jag ändra en bild flera gånger utan att det kostar extra?', answer: 'Ja, på Standard-nivån och uppåt ingår obegränsad omgenerering — bara den slutgiltiga nedladdningen av en bild räknas mot dina foto-krediter.' },
    ],
  },
  {
    slug: 'planner-5d',
    title: 'Planner 5D',
    content_mdx: `<p><strong>Betyg: 7,8/10</strong></p>
<h2>Planner 5D recension 2026 — det enda verktyget som faktiskt ritar en planritning</h2>

<p>Sex av sju verktyg i den här jämförelsen gör samma grundsak på olika sätt: de redigerar ett foto eller en rendering av ett rum som redan existerar. Planner 5D (planner5d.com) gör något helt annat — det låter dig rita upp en bostad från ett tomt blad, eller konvertera en befintlig planritning till en redigerbar 3D-modell. Ingen av de andra sex löser det problemet, oavsett hur bra deras bilder ser ut.</p>

<h2>Vad gör Planner 5D faktiskt?</h2>
<p>Till skillnad från de fotobaserade verktygen i jämförelsen är Planner 5D i grunden en etablerad planerings- och hemdesignplattform, inte en ny AI-startup — AI-funktionerna är tillägg på en sedan länge existerande kärnprodukt. AI-planritningsigenkänning låter dig ladda upp en bild av en befintlig planritning (ett foto av en pappersritning, eller en gammal digital skiss) och få tillbaka en redigerbar 3D-modell inom några minuter. Därifrån kan du gå fram och tillbaka mellan 2D och 3D i samma projekt, förhandsgranska rummet fotorealistiskt med AI-assisterad rendering, och låta en automatisk möbleringsfunktion fylla ett tomt, ritat rum med en första uppsättning möbler att justera vidare.</p>

<p>Ett konkret scenario: du ska göra en tillbyggnad och har bara en gammal, handritad planritning av huset från när det byggdes. Istället för att manuellt rita upp hela planen digitalt innan du kan börja experimentera med den nya delen, fotograferar du den befintliga ritningen, låter AI-igenkänningen konvertera den till en redigerbar modell, och lägger till tillbyggnaden direkt i samma 3D-vy. Det är en helt annan utgångspunkt än att, som hos till exempel <a href="/ai-verktyg/interior-ai">Interior AI</a>, ladda upp ett foto av ett befintligt rum för att se det omdekorerat — här finns ännu inget rum att fotografera.</p>

<h2>Var det brister</h2>
<p>AI-funktionerna känns tydligt tillagda på en äldre kärnprodukt snarare än byggda AI-först. Gränssnittet och arbetsflödet bär spår av en plattform som funnits längre än de AI-native konkurrenterna, vilket kan märkas i hur naturligt de nyare funktionerna är integrerade i helheten.</p>

<p>Den andra, mer konkreta svagheten: de exakta priserna för de betalda AI-nivåerna är inte tydligt publicerade. En gratis grundversion finns att testa ("Get Started For Free"), men vad en fullständig AI-prenumeration faktiskt kostar per månad gick inte att fastställa med säkerhet vid den här genomgången — kontrollera aktuellt pris direkt på planner5d.com innan du planerar ett köp.</p>

<h2>Så ser ett typiskt flöde ut, steg för steg</h2>
<ol>
<li><strong>Fotografera eller skanna en befintlig planritning.</strong> En gammal pappersritning fungerar som underlag för AI-igenkänningen.</li>
<li><strong>Låt verktyget konvertera den till en redigerbar modell.</strong> Processen tar enligt leverantören några minuter, inte timmar.</li>
<li><strong>Justera väggar, dörrar och rumsindelning i 2D.</strong> Ändringar följer med automatiskt över till 3D-vyn.</li>
<li><strong>Låt AI:n föreslå en första möblering.</strong> Automöbleringen ger en utgångspunkt att justera vidare för hand.</li>
<li><strong>Förhandsgranska i fotorealistisk 3D.</strong> Ett sätt att se helheten innan en faktisk ombyggnad påbörjas.</li>
</ol>

<p>Steg ett och två är det som helt saknas hos de andra sex verktygen i den här jämförelsen — ingen av dem kan utgå från en pappersritning istället för ett foto av ett rum som redan existerar.</p>

<h2>Priset i detalj</h2>
<p>En gratis grundversion finns, bekräftad via webbplatsens egen uppmaning att komma igång gratis. De betalda nivåernas exakta priser för AI-funktionerna specifikt gick inte att fastställa tydligt vid granskningstillfället den 9 december 2026 — det här är den enda prisuppgiften i hela jämförelsen som förtjänar en extra kontroll innan beslut, snarare än att tas för given från den här texten.</p>

<h2>Vem ska faktiskt välja Planner 5D?</h2>
<p>Den som behöver en faktisk planritning — en ombyggnad, en tillbyggnad, eller att digitalisera en gammal pappersritning — snarare än att bara se ett befintligt, redan möblerat rum i en annan stil. Det är den enda rimliga punkten att börja i den här jämförelsen för det specifika behovet. Den som bara vill testa en ny inredningsstil på ett foto av ett rum som redan finns har mer och snabbare nytta av RoomGPT eller Spacely AI.</p>`,
    faq: [
      { question: 'Kan Planner 5D rita en helt ny planritning från grunden?', answer: 'Ja — till skillnad från de andra sex verktygen i jämförelsen, som alla redigerar ett befintligt foto eller en befintlig rendering, kan Planner 5D bygga en bostad i 2D och 3D från ett tomt blad.' },
      { question: 'Kan jag konvertera en gammal pappersritning till en digital modell?', answer: 'Ja, det är en av kärnfunktionerna — AI-planritningsigenkänning konverterar en uppladdad bild av en befintlig planritning till en redigerbar 3D-modell inom några minuter.' },
      { question: 'Vad kostar de betalda AI-nivåerna?', answer: 'Exakta priser gick inte att fastställa tydligt vid granskningen i december 2026 — kontrollera aktuellt pris direkt på planner5d.com. En gratis grundversion finns bekräftat.' },
      { question: 'Är Planner 5D ett nytt AI-verktyg eller en äldre plattform?', answer: 'En äldre, etablerad planerings- och hemdesignplattform som fått AI-funktioner tillagda — inte en ny AI-startup. Det märks i både stabilitet och i att AI-delarna känns som tillägg snarare än kärnan.' },
    ],
  },
  {
    slug: 'ikea-kreativ',
    title: 'IKEA Kreativ',
    content_mdx: `<p><strong>Betyg: 7,9/10</strong></p>
<h2>IKEA Kreativ recension 2026 — gratis, men bara om du redan handlar på IKEA</h2>

<p>IKEA Kreativ hör egentligen inte hemma i en betygsjämförelse mot de övriga sex verktygen i den här guiden, och det är värt att säga rakt ut innan recensionen börjar: det är inte en SaaS-produkt som konkurrerar om ditt abonnemang, utan en gratis funktion i IKEA-appen byggd för att sälja IKEA:s egna möbler. Bedömd inom den ramen är det ett genuint bra verktyg.</p>

<h2>Vad gör IKEA Kreativ faktiskt?</h2>
<p>Till skillnad från verktygen som bygger på ett enkelt foto skannar IKEA Kreativ ditt faktiska rum med mobilkameran — en skillnad som märks i resultatet. Istället för att AI:n ska tolka djup, skala och ljus från ett platt foto har den en faktisk 3D-modell av ditt rum att utgå från när en specifik IKEA-produkt placeras i den. Funktionen, utvecklad av IKEA och Ingka Group och lanserad 2022, har sedan fått fler lägen, bland annat ett för att planera sovrum och sömnmiljö specifikt.</p>

<p>Ett konkret scenario: du funderar på en ny soffa men är osäker på om den faktiskt får plats och ser rätt ut i proportion till resten av rummet. Istället för att mäta och gissa skannar du vardagsrummet i appen, väljer soffmodellen du funderar på, och ser den i rätt skala på rätt plats — och kan byta mellan flera modeller i samma skannade rum för att jämföra direkt, innan du bokar leverans eller åker till varuhuset.</p>

<h2>Var det brister</h2>
<p>Begränsningen är lika tydlig som styrkan: du ser bara IKEA:s eget sortiment. Vill du jämföra en IKEA-soffa mot ett alternativ från en annan tillverkare i samma skannade rum går det inte — och om du vill ha en helt fri, varumärkesoberoende designidé, snarare än att testa specifika produkter, är verktygen i resten av den här jämförelsen (RoomGPT, Spacely AI, Interior AI) mer relevanta.</p>

<h2>Så ser ett typiskt flöde ut, steg för steg</h2>
<ol>
<li><strong>Öppna IKEA Kreativ i appen eller på ikea.com.</strong> Ingen betalning eller provperiod att ta ställning till.</li>
<li><strong>Skanna rummet med mobilkameran.</strong> Appen bygger en 3D-modell av det faktiska utrymmet, inte bara ett platt foto.</li>
<li><strong>Sök upp en produkt i IKEA:s sortiment.</strong> En soffa, en säng, en hylla — vad du redan funderar på att köpa.</li>
<li><strong>Placera den i den skannade modellen.</strong> Skalan baseras på det riktiga rummet, inte en uppskattning.</li>
<li><strong>Jämför flera produkter i samma skannade rum.</strong> Byt mellan alternativ utan att skanna om varje gång.</li>
</ol>

<p>Skillnaden mot ett fotobaserat verktyg som <a href="/ai-verktyg/roomgpt">RoomGPT</a> ligger i steg två: en faktisk rumsskanning ger en mer tillförlitlig känsla för skala och proportion än en AI-tolkning av ett platt foto, men begränsar dig samtidigt till IKEA:s eget sortiment i resten av flödet.</p>

<h2>Priset i detalj</h2>
<p>Helt gratis, utan betalnivå av något slag — eftersom funktionen är ett försäljningsverktyg för IKEA:s egna produkter snarare än en fristående tjänst som behöver ta betalt för sig själv. Tillgängligt via IKEA-appen och ikea.com, med egna svenskspråkiga instruktioner publicerade på ikea.com/se — IKEA:s support-FAQ "Hur skannar jag ett rum med IKEA Kreativ?" bekräftar att funktionen finns och förklaras på svenska för den svenska marknaden.</p>

<h2>Vem ska faktiskt välja IKEA Kreativ?</h2>
<p>Alla som redan lutar åt att handla hos IKEA och vill se en specifik produkt i sitt eget rum innan de bestämmer sig — det är svårt att hitta en bättre anledning att inte göra det, eftersom det kostar ingenting och tar några minuter att skanna rummet. Den som vill ha en fri designidé utan att vara bunden till ett enda varumärkes sortiment bör däremot gå direkt till ett av de andra verktygen i den här jämförelsen istället.</p>`,
    faq: [
      { question: 'Kostar IKEA Kreativ något?', answer: 'Nej, det är helt gratis via IKEA-appen och ikea.com — det finns ingen betalnivå.' },
      { question: 'Fungerar IKEA Kreativ i Sverige, på svenska?', answer: 'Ja. IKEA publicerar egna svenskspråkiga instruktioner för funktionen på ikea.com/se, inklusive en FAQ om hur man skannar ett rum.' },
      { question: 'Kan jag se möbler från andra varumärken i IKEA Kreativ?', answer: 'Nej, verktyget visar bara IKEA:s eget sortiment. Det är ett produktvisualiseringsverktyg för IKEA, inte ett generellt inredningsverktyg.' },
      { question: 'Hur skiljer sig IKEA Kreativ från verktyg som RoomGPT eller Spacely AI?', answer: 'IKEA Kreativ skannar ditt faktiska rum i 3D och placerar specifika, köpbara IKEA-produkter i det. RoomGPT och Spacely AI genererar istället nya bilder utifrån valfri stil eller möblering, utan koppling till ett enda varumärkes sortiment.' },
    ],
  },
];

async function upsertReview(r: ReviewRow) {
  const path = `/ai-verktyg/${r.slug}`;
  const { data: existing } = await db.from('articles').select('id').eq('path', path).maybeSingle();
  const row = {
    slug: r.slug,
    path,
    // Dash är avsiktlig — lib/rating.ts toolNameFromTitle() splittar på
    // em/en-dash och tar första delen för att bygga H1 ("X Recension") i
    // ReviewTemplate. Utan dash blir hela titelsträngen "toolName" och
    // headern dubbleras till "X recension 2026 Recension".
    title: `${r.title} – Recension, pris och betyg (2026)`,
    type: 'page',
    category: null,
    parent_slug: PARENT_SLUG,
    affiliate_url: null,
    published_at: null,
    author_slug: 'nicklas-hallberg',
    seo_title: `${r.title} recension 2026 — pris och betyg`,
    content_mdx: r.content_mdx,
    faq: r.faq,
  };
  if (existing) {
    const { error } = await db.from('articles').update(row).eq('id', existing.id);
    if (error) { console.error(r.slug, error); process.exit(1); }
    console.log(`OK (update): ${r.slug}`);
  } else {
    const { error } = await db.from('articles').insert(row);
    if (error) { console.error(r.slug, error); process.exit(1); }
    console.log(`OK (insert): ${r.slug}`);
  }
}

async function main() {
  for (const r of reviews) await upsertReview(r);
}
main();
