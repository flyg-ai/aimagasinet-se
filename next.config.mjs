import { yrkesRedirects } from './redirects.generated.mjs';
import { designerFotografRedirects } from './redirects-designer-fotograf.mjs';
import { flattenRedirects } from './redirects.flatten.generated.mjs';
import { dedupRedirects } from './redirects.dedup.generated.mjs';
import { cronDupeRedirects } from './redirects.cron-dupes.mjs';
import { seoTestRedirects, seoTestSupersededSources } from './redirects.seo-test.mjs';
import { retiredRedirects, resolveRetired } from './redirects.retired.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Match the trailing-slash form Google already has indexed from the
  // old WordPress install (e.g. /ai-verktyg/gratis/). Without this Next
  // 308-redirects /foo/ → /foo, which drops link equity on the old URLs.
  trailingSlash: true,
  experimental: {
    // /admin laddar upp omslagsbilder via en server action. Standardtaket är
    // 1 MB; Vercel tar emot högst 4,5 MB. Formuläret skalar ner större filer
    // i webbläsaren så att de håller sig under 4 MB.
    serverActions: { bodySizeLimit: '4mb' },
  },
  images: {
    // Bilderna byts aldrig ut på en befintlig URL (nya filnamn vid nya bilder),
    // så en optimerad variant får leva i 30 dagar i stället för 60 sekunder.
    // Det håller nere antalet omvandlingar, som ligger på Hobby-taket.
    minimumCacheTTL: 2592000,
    remotePatterns: [
      // Legacy WP origin — kept for any leftover content_mdx inline images.
      { protocol: 'https', hostname: 'aimagasinet.se' },
      // Supabase Storage — destination for migrated/new images.
      { protocol: 'https', hostname: '**.supabase.co' },
      // Unsplash — omslagsbilder från den nattliga artikel-genereringen.
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async redirects() {
    // Eftersom trailingSlash: true gör Next ett extra 308 från slash-lös form
    // till slash-form. Om en redirect-destination saknar avslutande slash blir
    // varje gammal indexerad URL därför en 2-stegskedja: 301 → 308 → 200.
    // Normalisera alla interna destinationer till slash-form så det blir ETT
    // enda 301-hopp. Idempotent; rör inte root, externa URL:er eller query/hash.
    const trailing = (dest) => {
      if (!dest || dest === '/' || /^https?:\/\//i.test(dest)) return dest;
      if (dest.endsWith('/') || dest.includes('?') || dest.includes('#')) return dest;
      return `${dest}/`;
    };
    // Avpublicerade verktygssidor (se middleware.ts DEAD_TOOL_SLUGS): släng alla
    // redirect-regler som pekar PÅ dem — annars blir gamla yrke-/ekonomi-URL:er en
    // 301→410-kedja. Utan regel faller källorna i stället rakt till middleware som
    // 410:ar dem (matchar sista path-segmentet). Inget av dem är en flyttad sida.
    const DEAD_TOOL_SLUGS = new Set(['accountingai', 'accountingai-pro', 'reconcile-ai', 'height']);
    const pointsAtDead = (dest) => {
      const seg = String(dest ?? '').replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop();
      return DEAD_TOOL_SLUGS.has(seg);
    };
    // Formattestet (se redirects.seo-test.mjs) flyttar SEO-hubben till en
    // artikel. Regler i de genererade listorna som pekade PÅ hubben måste bort,
    // annars blir gamla indexerade URL:er en kedja 301 → 301 i stället för ett
    // hopp. Testets egna regler läggs först — Next tar första träffen — och
    // passerar inte det filtret, eftersom en av dem delar source med regeln
    // den ersätter.
    const superseded = (src) =>
      seoTestSupersededSources.has(String(src ?? '').replace(/\/+$/, ''));
    const norm = (list) =>
      list
        .filter((r) => !pointsAtDead(r.destination))
        .filter((r) => !superseded(r.source))
        .map((r) => ({ ...r, destination: trailing(resolveRetired(r.destination)) }));
    return [
      // Borttagna sidor december 2026, se redirects.retired.mjs.
      ...retiredRedirects.map((r) => ({ ...r, destination: trailing(r.destination) })),
      ...seoTestRedirects.map((r) => ({ ...r, destination: trailing(r.destination) })),
      ...norm([
      // ai-nyheter-kategorin är en allmän/blandad hink, inte en egen sektor
      // som de andra 6 — kolliderade namnmässigt med /nyheter (2 st "nyheter").
      // Egen hubsida bort, artiklarna lever kvar på sina egna slugs.
      {
        source: '/kategori/ai-nyheter/',
        destination: '/nyheter/',
        statusCode: 301,
      },
      // CapCut flyttad ut ur ai-video (produktion) till den nya
      // video-redigering-hubben (2026-12-03), platt adress som 87% av
      // övriga /ai-verktyg/*-recensioner (se lib/route-kind.ts).
      {
        source: '/ai-verktyg/ai-video/capcut-ai-vklipp/',
        destination: '/ai-verktyg/capcut-ai-vklipp/',
        statusCode: 301,
      },
      // ── Nedlagda verktyg (verifierat september 2026): Play.ht/Play.ai svarar
      //    inte längre på DNS, och Windsurf/Codeium har uppgått i Cognitions
      //    Devin. Duellsidorna är borttagna ur FEATURED_COMPARISONS, så de
      //    gamla URL:erna pekas om till närmast levande motsvarighet. ──
      {
        source: '/ai-verktyg/jamfor/elevenlabs-eller-play-ht/',
        destination: '/ai-verktyg/jamfor/elevenlabs-eller-murf/',
        statusCode: 301,
      },
      {
        source: '/ai-verktyg/jamfor/cursor-eller-windsurf/',
        destination: '/ai-verktyg/jamfor/cursor-eller-github-copilot/',
        statusCode: 301,
      },
      {
        source: '/ai-verktyg/jamfor/github-copilot-eller-windsurf/',
        destination: '/ai-verktyg/jamfor/cursor-eller-github-copilot/',
        statusCode: 301,
      },
      {
        source: '/ai-verktyg/jamfor/codeium-eller-github-copilot/',
        destination: '/ai-verktyg/jamfor/cursor-eller-github-copilot/',
        statusCode: 301,
      },
      {
        // Sora 2 nedlagd (verifierat september 2026): appen stängde 26 april
        // 2026, API:t stängs 24 sep 2026. Duellsidan borttagen ur
        // FEATURED_COMPARISONS — pekas om till närmast levande motsvarighet.
        source: '/ai-verktyg/jamfor/sora-2-eller-kling/',
        destination: '/ai-verktyg/jamfor/kling-eller-pika-labs/',
        statusCode: 301,
      },
      {
        // Fable 5-nyheten bytte slug recension → lansering.
        source: '/claude-fable-5-recension',
        destination: '/claude-fable-5-lansering',
        statusCode: 301,
      },
      {
        // ChatGPT Wallet skrevs två gånger med 3 dagars mellanrum (2026-11-16
        // och 2026-11-19) — samma nyhet, nästan samma titel. Den äldre,
        // tunnare versionen raderad ur DB (backup: tmp/deleted-chatgpt-
        // wallet-dupe-backup.json) och 301:ad till den som behålls.
        source: '/chatgpt-wallet-ai-agenter-handlar-at-dig',
        destination: '/openai-chatgpt-wallet-ai-agenter-shoppar',
        statusCode: 301,
      },
      {
        // ai-pa-jobbet omskriven 2026-11-22 (0 klick / 88 visn / pos 35,9 på
        // 12 mån enligt GSC — fel sökintention). Flyttad fran nested
        // /ai-guiden/-path till root for battre matchning mot "ai pa jobbet".
        source: '/ai-guiden/ai-pa-jobbet',
        destination: '/ai-pa-jobbet',
        statusCode: 301,
      },
      {
        // Felstavad variant ("und" i stället för "och") som aldrig publicerats
        // men ändå fått 26 visningar/90 dagar i GSC — troligen en extern
        // felskriven länk. Svarade 404; fångar in trafiken i stället för att
        // slösa den.
        source: '/vilken-ai-ar-bast-pa-svenska-vi-testade-chatgpt-claude-und-gemini',
        destination: '/vilken-ai-ar-bast-pa-svenska-vi-testade-chatgpt-claude-och-gemini',
        statusCode: 301,
      },
      {
        // Webbapp-artikeln kannibaliserade "bygga app med ai" mot mobilappsidan,
        // som vinner sökordet (GSC, 90 dagar: 0 klick vs 6 klick, 164 vs 394 vis).
        source: '/bygga-app-med-ai',
        destination: '/bygga-mobilapp-med-ai/',
        statusCode: 301,
      },
      // ── Gamla WordPress-URL:er som Google Search Console rapporterar
      //    som 404. 301 forwards link equity / rensar crawl-felen. ──
      // OBS: /hello-world och alla wp-* hanteras numera som 410 Gone i
      // middleware.ts (WP-skräp ska droppas av Google, inte forwardas).
      {
        // Gammalt kombinerat nyhetsinlägg → kanonisk nyhetskategori.
        source: '/ai-nyheter/ai-konst-marknadsforing-juridik',
        destination: '/kategori/ai-nyheter',
        statusCode: 301,
      },
      // ── GSC-404-audit (juni 2026): riktiga 404 med kanonisk destination
      //    verifierad mot DB + live. Dessa MÅSTE ligga i config-redirects (körs
      //    FÖRE middleware) så att /category/-källan nedan 301:ar och inte
      //    fångas av 410-patternet för /category/ i middleware.ts. ──
      {
        // Ljud-verktyg under gammal hub-slug ai-ljud-musik (ny: ai-ljud-och-musik),
        // flatten-redirecten täcker bara den nya slugen → denna saknades.
        source: '/ai-verktyg/ai-ljud-musik/elevenlabs',
        destination: '/ai-verktyg/elevenlabs',
        statusCode: 301,
      },
      {
        // GSC-sökordskannibalisering (okt 2026): två byte-identiska artiklar
        // om AI för CV/personligt brev publicerades 4 minuter efter varandra
        // 19 aug. Den här fick 0 impressions i Search Console och raderades;
        // /ai-cv-personligt-brev-basta-verktygen-prompts (publicerad först,
        // hade faktiska impressions) är kanonisk.
        source: '/ai-cv-och-personligt-brev-verktyg-prompts',
        destination: '/ai-cv-personligt-brev-basta-verktygen-prompts',
        statusCode: 301,
      },
      {
        // Tredje artikeln om samma ämne (svenska AI-bolag), publicerad 12 okt
        // 2026, tunn och mindre rigorös än /svenska-ai-foretag-2026 (som redan
        // är kanonisk mål för /svenska-ai-startups-2026, se redirects.seo-test.mjs
        // test 4). Avpublicerad och konsolideras in här.
        source: '/svenska-ai-startups-att-halla-koll-pa-2026',
        destination: '/svenska-ai-foretag-2026',
        statusCode: 301,
      },
      {
        // Röstklon-dubblett (upptäckt 16 nov 2026): kortare generell artikel
        // publicerad 17 sep 2026 om samma ämne som den nya steg-för-steg-guiden
        // (15 nov 2026), som är ett strikt superset — även "vad du inte får
        // göra"-vinkeln (samtycke/missbruk) täcks i nya guidens avsnitt
        // "Ansvarsfullt bruk". Avpublicerad och konsolideras in här.
        source: '/sa-klonar-du-din-egen-rost-och-vad-du-inte-far-gora-med-den',
        destination: '/sa-klonar-du-din-rost-med-ai-steg-for-steg-2026',
        statusCode: 301,
      },
      {
        // GEO-guiden flyttad från /ai-guiden/* (StandalonePageTemplate, "död"
        // sektion utan startsides-synlighet) till en vanlig article-sida så
        // den dyker upp som senaste publicerade på startsidan (22 okt 2026).
        source: '/ai-guiden/geo-generative-engine-optimization',
        destination: '/geo-generative-engine-optimization',
        statusCode: 301,
      },
      {
        // WP-dubblett med "-2"-suffix → kanonisk recension.
        source: '/ai-verktyg/juridik/harvey-ai-2',
        destination: '/ai-verktyg/harvey-ai',
        statusCode: 301,
      },
      {
        // AI-agenter-kannibalisering (GSC-granskning 7 dec 2026): guiden hade
        // 113 impr/0 klick och usla positioner, målet redan bäst trafikerat
        // (1 klick). Bygg-din-egen-AI-agent-avsnittet flyttat in i
        // /ai-verktyg/ai-agenter, guiden avpublicerad hit.
        source: '/ai-guiden/ai-agenter',
        destination: '/ai-verktyg/ai-agenter',
        statusCode: 301,
      },
      {
        // Samma kannibalisering: gammal orphan-nyhetspost (apr 2026) som
        // rankade dåligt (pos 77-90) på "ai agenter"/"ai-agenter" och
        // konkurrerade med samma målsida.
        source: '/ai-agenter-2026-vad-det-ar-hur-de-fungerar-och-varfor-de-forandrar-allt',
        destination: '/ai-verktyg/ai-agenter',
        statusCode: 301,
      },
      {
        // Felaktig kategori-slug (rätt: ai-sakerhet-etik).
        source: '/kategori/ai-sakerhet',
        destination: '/kategori/ai-sakerhet-etik',
        statusCode: 301,
      },
      {
        // Gammal WP-engelsk taxonomi /category/ → svensk /kategori/ (motsvarighet finns).
        source: '/category/samhalle-paverkan',
        destination: '/kategori/samhalle-paverkan',
        statusCode: 301,
      },
      {
        // Gamla företags-ingångar → kanonisk företags-hub.
        source: '/ai-for-foretag',
        destination: '/ai-verktyg/foretag',
        statusCode: 301,
      },
      {
        source: '/ai-verktyg/ai-for-foretag',
        destination: '/ai-verktyg/foretag',
        statusCode: 301,
      },
      {
        source: '/ai-verktyg/ai-verktyg-for-foretag',
        destination: '/ai-verktyg/foretag',
        statusCode: 301,
      },
      {
        // Gammal kod-hub-slug → kanonisk kod-hub.
        source: '/ai-verktyg/ai-verktyg-for-kod',
        destination: '/ai-verktyg/ai-kod-verktyg',
        statusCode: 301,
      },
      {
        // Gamla bild-hub-slugs (saknad bindestreck / kort form) → kanonisk bild-hub.
        source: '/ai-verktyg/ai-bildverktyg',
        destination: '/ai-verktyg/ai-bild-verktyg',
        statusCode: 301,
      },
      {
        source: '/ai-verktyg/ai-bild',
        destination: '/ai-verktyg/ai-bild-verktyg',
        statusCode: 301,
      },
      {
        // Kannibaliserade huvudhubben på "ai bild/bilder" (GSC: pos 27,6 vs
        // huvudhubbens pos 8,5 på samma fras) — mergad in som gratis-sektion
        // i stället, se build-bild-verktyg-and-gratis.ts.
        source: '/ai-verktyg/gratis/ai-bilder',
        destination: '/ai-verktyg/ai-bild-verktyg',
        statusCode: 301,
      },
      {
        // Ersatt av en bred steg-för-steg-nybörjarguide 2026-11-14 (den gamla
        // avpublicerades — GSC visade 1 impression/30 dagar och noll interna
        // länkar). Ersättningsartikeln bytte i sin tur vinkel och slug samma
        // dag (från en för smal "referensbild-först"-vinkel), se nästa regel.
        source: '/sa-gor-du-proffsiga-ai-videor-2026',
        destination: '/skapa-ai-video-steg-for-steg-2026',
        statusCode: 301,
      },
      {
        // Artikeln hann publiceras kort med den smala vinkeln/slugen innan
        // den breddades till en fullständig nybörjarguide samma dag.
        source: '/generera-referensbild-forst-ai-video-guide-2026',
        destination: '/skapa-ai-video-steg-for-steg-2026',
        statusCode: 301,
      },
      {
        // Kort alternativ slug → kanonisk full slug (samma artikel i DB).
        source: '/trump-stoppar-anthropic-pentagon-sakerhetsrisk',
        destination: '/trump-stoppar-anthropic-i-usa-pentagon-klassar-ai-bolaget-som-sakerhetsrisk',
        statusCode: 301,
      },
      {
        // Gamla yrke-subkategorier utan egen subhub → förälder-hubben ekonomi.
        source: '/ai-verktyg/foretag/yrke/ekonomi-redovisning/kalkyl-analys',
        destination: '/ai-verktyg/ekonomi',
        statusCode: 301,
      },
      {
        source: '/ai-verktyg/foretag/yrke/ekonomi-redovisning/rapporter',
        destination: '/ai-verktyg/ekonomi',
        statusCode: 301,
      },
      {
        // Kod-hubben bytte slug ai-kod → ai-kod-verktyg.
        source: '/ai-verktyg/ai-kod/github-copilot',
        destination: '/ai-verktyg/github-copilot',
        statusCode: 301,
      },
      {
        // Samma bytte-slug-fall som ovan, men för den nakna hub-länken utan
        // verktygsnamn (saknades — gav 404, hittad 2026-12-14).
        source: '/ai-verktyg/ai-kod',
        destination: '/ai-verktyg/ai-kod-verktyg',
        statusCode: 301,
      },
      {
        // Ljud-hubben bytte slug ai-ljud-musik → ai-ljud-och-musik.
        source: '/ai-verktyg/ai-ljud-musik',
        destination: '/ai-verktyg/ai-ljud-och-musik',
        statusCode: 301,
      },
      {
        source: '/ai-verktyg/ai-text-verktyg/claude-3-5-sonnet',
        destination: '/ai-verktyg/claude',
        statusCode: 301,
      },
      // AI-video-hubben flyttad in i standardstrukturen, nov 2026:
      // /ai-video/* -> /ai-verktyg/ai-video/* (samma mönster som övriga
      // kategori-hubbar). Den gamla dubblettsidan /ai-verktyg/ai-video-verktyg
      // pekas direkt till slutdestinationen för att undvika dubbla hopp.
      {
        source: '/ai-verktyg/ai-video-verktyg',
        destination: '/ai-verktyg/ai-video',
        statusCode: 301,
      },
      {
        source: '/ai-verktyg/ai-video-verktyg/:tool',
        destination: '/ai-verktyg/ai-video/:tool',
        statusCode: 301,
      },
      {
        source: '/ai-video',
        destination: '/ai-verktyg/ai-video',
        statusCode: 301,
      },
      {
        source: '/ai-video/:tool',
        destination: '/ai-verktyg/ai-video/:tool',
        statusCode: 301,
      },
      // Tunna "-bredig"-recensionerna slogs ihop med de nyare, djupare
      // recensionerna av samma verktyg under ai-bild-verktyg-hubben, nov 2026.
      {
        source: '/ai-verktyg/luminar-neo-bredig',
        destination: '/ai-verktyg/luminar-neo',
        statusCode: 301,
      },
      {
        source: '/ai-verktyg/topaz-photo-bredig',
        destination: '/ai-verktyg/topaz-photo-ai',
        statusCode: 301,
      },
      // Flick AI och Flick var två separata recensioner av samma produkt
      // (Flick Social Ltd., grundat 2018) med olika betyg — slogs ihop till
      // "flick" (högre kvalitet, redan vald som kanonisk i route-kind.ts),
      // nov 2026.
      {
        source: '/ai-verktyg/flick-ai',
        destination: '/ai-verktyg/flick',
        statusCode: 301,
      },
      // descript-ljud (ai-ljud-och-musik-hubben) var en andra, nästan
      // identisk recension av samma Descript-produkt som redan täcktes av
      // "descript" (podcast-ljudredigering- och transkribering-hubbarna),
      // nov 2026.
      {
        source: '/ai-verktyg/descript-ljud',
        destination: '/ai-verktyg/descript',
        statusCode: 301,
      },
      // Casetext köptes upp av Thomson Reuters 2023 och den fristående
      // produkten stängdes våren 2025 — casetext.com redirectar nu till
      // CoCounsel/Westlaw. Pekar om till vår nya CoCounsel-recension, nov 2026.
      {
        source: '/ai-verktyg/casetext',
        destination: '/ai-verktyg/cocounsel',
        statusCode: 301,
      },
      // Older Dec 2025 short-form article superseded by the
      // comprehensive Dec 12 "Topp 50 AI-låtar"-listan. 301 forwards
      // link equity to the newer page.
      {
        source: '/ai-musik-tar-over-spotify-har-ar-fem-latar-som-redan-toppar-listorna',
        destination: '/topp-50-ai-latar-pa-spotify-2026',
        statusCode: 301,
      },
      {
        // Yrkes-indexsidan ersatt av den nya /ai-verktyg/foretag-ingångssidan
        // (kategori- + yrkes-grid). Barnsidorna /foretag/yrke/* lever kvar.
        source: '/ai-verktyg/foretag/yrke',
        destination: '/ai-verktyg/foretag',
        statusCode: 301,
      },
      // Yrkes-omstrukturering: gamla /ai-verktyg/foretag/yrke/* → kanoniska
      // /ai-verktyg/{juridik|kundservice|rekrytering|ekonomi|marknadsforing}/*
      // (auto-genererad lista, se scripts/build-redirects-config.ts).
      // ── Yrkesguide-konsolidering (juni 2026): 6 tunna/överlappande yrkesguider
      //    301:as in i sin kategori-hub. Unik prosa mergades in i hubbarnas
      //    content_mdx först (scripts/merge-yrke-into-hubs.ts). norm() ger
      //    single-hop slash-form. ──
      { source: '/ai-verktyg/kundservice/kundtjanst-yrke', destination: '/ai-verktyg/kundservice', statusCode: 301 },
      { source: '/ai-verktyg/rekrytering/rekryterare', destination: '/ai-verktyg/rekrytering', statusCode: 301 },
      { source: '/ai-verktyg/marknadsforing/marknadsforing-yrke', destination: '/ai-verktyg/marknadsforing', statusCode: 301 },
      { source: '/ai-verktyg/juridik/advokat', destination: '/ai-verktyg/juridik', statusCode: 301 },
      { source: '/ai-verktyg/ekonomi/bokforare', destination: '/ai-verktyg/ekonomi/bokforing', statusCode: 301 },
      {
        // Direkthopp efter flatten-testet nedan (revisor-yrket pekade på gamla
        // nästlade redovisning-hubben; inte direkt mot kedja).
        source: '/ai-verktyg/ekonomi/revisor',
        destination: '/ai-verktyg/redovisning',
        statusCode: 301,
      },
      {
        // ── Test 11 (18 nov 2026): redovisning bryts loss från ekonomi-hubben
        //    till en egen, flat hub under /ai-verktyg — samma mönster som
        //    HR/lärare-testerna (eget ämne, egen köpargrupp: byrå/revisor,
        //    inte samma marknad som bokförings-artikeln). Omdöpt samtidigt
        //    till en tydligare Big4/byrå-vinkel (se uppdaterad titel i DB).
        //    ÅTERSTÄLLNING: ta bort denna regel + regeln ovan (revisor), sätt
        //    tillbaka path/parent_slug/slug i DB till det nästlade läget.
        source: '/ai-verktyg/ekonomi/redovisning',
        destination: '/ai-verktyg/redovisning',
        statusCode: 301,
      },
      ...yrkesRedirects,
      // Designer/fotograf-video-uppstädning: dubbletter → kanonisk, orphans
      // flyttade till kategori-hub, tomma topplista-hubbar → kategori-hub.
      ...designerFotografRedirects,
      // Review-flattening: gamla /ai-verktyg/<kategori>/<slug> → flata
      // /ai-verktyg/<slug> (auto-genererad, se scripts/flatten-reviews.ts).
      ...flattenRedirects,
      // Dubblett-sammanslagning: raderade varianter → kanonisk /ai-verktyg/<slug>
      // (auto-genererad, se scripts/merge-duplicates.ts).
      ...dedupRedirects,
      // Cron-dubbletter (aug 2026): -2-suffixade omgenereringar → originalet.
      // Se redirects.cron-dupes.mjs för bakgrund.
      ...cronDupeRedirects,
      ]),
    ];
  },
};

export default nextConfig;
