/**
 * Verktygsprofiler för /ai-verktyg/inredning — AI för inredning och
 * rumsplanering. Mergas in i REVIEW_KNOWN av lib/review-profiles.ts.
 * Fakta verifierade mot respektive tjänsts egen hemsida/prissida 2026-12-09
 * (RoomGPT: prissida gick inte att nå direkt — beskrivs därför utan exakta
 * siffror, se recensionstexten). IKEA Kreativs svenska tillgänglighet
 * verifierad via ikea.com/se/sv (FAQ "Hur skannar jag ett rum med IKEA
 * Kreativ?").
 *
 * hq/founded tillagda 2026-12-09 efter upptäckt att mallens fallback
 * ("San Francisco, USA" för alla verktyg utan explicit hq) annars hade
 * publicerat fel bolagsort rakt av — t.ex. IKEA (Älmhult) och Planner 5D
 * (Vilnius) är uppenbart inte SF. Verifierat mot Crunchbase/LinkedIn/
 * Tracxn/bolagets egna villkor, inte primärkälla i alla fall — flaggat per
 * rad där källorna är svagare (katalogsajter, inte bolagets egen sida).
 */
import type { ReviewProfile } from './review-profiles';

export const CATEGORY_HUB_REVIEW_KNOWN_INREDNING: Record<string, Partial<ReviewProfile>> = {
  'interior-ai': {
    logo: 'bg-amber-600',
    ctaName: 'Interior AI',
    fallbackUrl: 'https://interiorai.com',
    company: 'Interior AI',
    model: 'Interior AI Render Engine',
    founded: 2022,
    hq: 'Toronto, Kanada',
    useCases: ['Omdesigna ett rum från ett foto', 'Virtuell home staging inför försäljning', 'Skiss- eller SketchUp-fil till foto­realistisk bild', 'Exteriör- och trädgårdsdesign'],
    tags: ['Rumsredesign', 'Home staging', 'Exteriör', 'Walkthrough-video'],
    pros: ['Bredast funktionsyta i kategorin — interiör, exteriör, staging och video i samma verktyg', 'Kommersiell licens ingår redan på billigaste nivån', 'Snabba renderingar (runt 25 sekunder)'],
    cons: ['Ingen gratisnivå eller provperiod att testa innan köp', 'Högre pris än flera konkurrenter', 'Komplexa rum med mycket detaljer kan ge mindre realistiska resultat'],
    offer: { title: 'Pro från 29 USD/mån (årsvis)', price: 'Pro 49 USD/mån · Premium 99 USD/mån · Ultra 199 USD/mån', bestFor: 'Den som vill ha staging, exteriör och video i ett verktyg' },
    label: 'Bäst bredd',
    score: 8.1,
  },
  roomgpt: {
    logo: 'bg-violet-600',
    ctaName: 'RoomGPT',
    fallbackUrl: 'https://roomgpt.io',
    company: 'RoomGPT',
    model: 'RoomGPT',
    founded: 2023,
    hq: 'Philadelphia, USA',
    useCases: ['Snabb redesign av ett enda rumsfoto', 'Inspiration inför en renovering', 'Prova olika inredningsstilar innan köp av möbler'],
    tags: ['Enkelt gränssnitt', 'Stilbyte', 'Stor användarbas'],
    pros: ['Extremt enkelt — en bild in, flera stilförslag ut', 'Används av miljoner, väletablerat namn i kategorin', 'Ingen inlärningskurva'],
    cons: ['Exakta priser visas inte öppet på hemsidan — kräver inloggning för att se vad som faktiskt kostar', 'Saknar staging, golvplaner och exteriördesign som bredare konkurrenter erbjuder', 'Ingen samarbets- eller teamfunktion'],
    offer: { title: 'Fri provanvändning', price: 'Köp i kreditpaket (exakt pris visas i appen)', bestFor: 'Snabb inspiration utan att lära sig ett nytt verktyg' },
    label: 'Bäst för nybörjare',
    score: 7.5,
  },
  'spacely-ai': {
    logo: 'bg-sky-600',
    ctaName: 'Spacely AI',
    fallbackUrl: 'https://spacely.ai',
    company: 'Spacely AI',
    model: 'Spacely Realistic Render',
    founded: 2023,
    hq: 'Bangkok, Thailand',
    useCases: ['Redigera ljus, möbler och material i en befintlig rendering', 'Samarbeta med kollegor i realtid kring ett projekt', 'Importera SketchUp-filer för fotorealistisk rendering'],
    tags: ['Gratisnivå', 'Team Canvas', 'SketchUp-integration', 'Proffsinriktat'],
    pros: ['Genuint användbar gratisnivå utan vattenstämpel eller kreditkort', 'Riktar sig till inredare och arkitekter, inte bara konsumenter', 'Redigerar en befintlig rendering istället för att bygga om allt från noll'],
    cons: ['Priser för Personal/Studio/Agency anges inte öppet — kräver kontakt för offert', 'Mer avancerat gränssnitt än de renodlade konsumentverktygen'],
    offer: { title: 'Gratis för alltid (40 krediter)', price: 'Gratis · Personal/Studio/Agency på begäran · Education 30 USD/mån', bestFor: 'Inredare och arkitekter som vill testa innan de betalar' },
    label: 'Bäst gratisnivå',
    score: 8.4,
  },
  'reimagine-home': {
    logo: 'bg-emerald-600',
    ctaName: 'REimagine Home',
    fallbackUrl: 'https://reimaginehome.ai',
    company: 'ReimagineHome.ai',
    model: 'ReimagineHome AI',
    hq: 'Dover, Delaware, USA',
    useCases: ['Home staging inför en bostadsförsäljning', 'Hitta riktiga, köpbara möbler som matchar en genererad design', 'Redesign av flera listningsbilder i batch för mäklare'],
    tags: ['Home staging', 'Shoppbara möbler', 'Mäklarverktyg', 'Konversationell redigering'],
    pros: ['Matchar genererad design mot riktiga, köpbara möbler — ovanligt bland konkurrenterna', 'Konversationsbaserad finjustering (byt väggfärg, byt stol) kostar inga krediter', '5 gratis designer med samma AI som betalplanerna'],
    cons: ['Riktar sig tydligt mot mäklare och den amerikanska/engelskspråkiga bostadsmarknaden', 'Lägsta plan (30 krediter/mån) räcker inte långt för löpande bruk'],
    offer: { title: '5 gratis designer, ingen kortuppgift', price: 'Essential 19 USD/mån · Pro 36 USD/mån · Advanced 59 USD/mån · Agency 119 USD/mån', bestFor: 'Mäklare som vill stagea en bostad inför försäljning' },
    label: 'Bäst för home staging',
    score: 8.0,
  },
  'collov-ai': {
    logo: 'bg-rose-600',
    ctaName: 'Collov AI',
    fallbackUrl: 'https://collov.ai',
    company: 'Collov AI',
    model: 'Collov AI',
    founded: 2021,
    hq: 'Redwood City, USA',
    useCases: ['Virtuell möblering av tomma bostadsannonser', 'Säsongsanpassade eller skymningsbilder till en annons', '360°-panoramor och virtuella visningar för mäklare'],
    tags: ['Virtuell staging', 'Mäklarverktyg', '360°-visning', 'Transparent prissättning'],
    pros: ['Tydligast publicerade priser av verktygen i jämförelsen', 'Kommersiell licens ingår redan på lägsta nivån', 'Obegränsad omgenerering på lägsta plan'],
    cons: ['Ingen permanent gratisnivå — bara en begränsad provversion med vattenstämpel', 'Kostnaden skalar med antal foton, kan bli dyrt vid stora annonsvolymer'],
    offer: { title: 'Begränsad gratis provversion', price: 'Standard 19 USD/mån · Advanced 49 USD/mån · Premium 79 USD/mån · Enterprise 127 USD/mån', bestFor: 'Mäklare som behöver möblera tomma annonsbilder' },
    label: 'Bäst prisklarhet',
    score: 8.2,
  },
  'planner-5d': {
    logo: 'bg-indigo-600',
    ctaName: 'Planner 5D',
    fallbackUrl: 'https://planner5d.com',
    company: 'Planner 5D',
    model: 'Planner 5D AI Studio',
    founded: 2011,
    hq: 'Vilnius, Litauen',
    useCases: ['Rita eller konvertera en befintlig planritning till en redigerbar 3D-modell', 'Bygga en bostad från grunden i 2D och 3D', 'Automatisk AI-möblering av ett rum'],
    tags: ['Planritning', '2D till 3D', 'AI-möblering', 'Etablerad plattform'],
    pros: ['Enda verktyget i jämförelsen som faktiskt genererar och redigerar hela planritningar, inte bara enskilda rumsfoton', 'Byggt på en mogen, sedan länge etablerad planeringsplattform snarare än en ny AI-startup', 'Gratisnivå att testa innan köp'],
    cons: ['AI-funktionerna känns pålagda på en äldre kärnprodukt snarare än byggda AI-först', 'Exakta priser för de betalda AI-nivåerna är inte tydligt publicerade'],
    offer: { title: 'Gratis grundversion', price: 'Betalda nivåer, se planner5d.com', bestFor: 'Den som vill rita eller konvertera en faktisk planritning' },
    label: 'Bäst för planritningar',
    score: 7.8,
  },
  'ikea-kreativ': {
    logo: 'bg-blue-700',
    ctaName: 'IKEA Kreativ',
    fallbackUrl: 'https://www.ikea.com/se/sv/ikea-app/',
    company: 'IKEA / Ingka Group',
    model: 'IKEA Kreativ',
    founded: 1943,
    hq: 'Älmhult, Sverige',
    useCases: ['Skanna ditt eget rum och placera riktiga IKEA-möbler i det', 'Testa hur en specifik soffa eller säng ser ut hemma innan köp', 'Planera ett sovrum eller vardagsrum med IKEA:s sortiment'],
    tags: ['Helt gratis', 'Rumsskanning', 'Svensktillgängligt', 'IKEA-sortiment'],
    pros: ['Helt gratis — ingen prenumeration eller provperiod att hålla reda på', 'Skannar ditt faktiska rum istället för att bara tolka ett foto', 'Tillgängligt på svenska via IKEA-appen och ikea.se'],
    cons: ['Visar bara IKEA:s eget sortiment, inte ett generellt designverktyg', 'Fungerar bäst för att placera specifika produkter, inte för att generera helt fria designidéer'],
    offer: { title: 'Helt gratis', price: 'Gratis via IKEA-appen', bestFor: 'Den som redan handlar på IKEA och vill se möbler i sitt eget rum' },
    label: 'Bäst gratisval',
    score: 7.9,
  },
};
