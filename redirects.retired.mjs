/**
 * Borttagna sidor (december 2026). Enda källan för:
 *   1. 301-reglerna (next.config.mjs)
 *   2. 410 för sidor utan ersättare (middleware.ts)
 *   3. filtret som gömmer sidorna i topplistor, sitemap, sök och relaterat
 *      (lib/supabase.ts) — recensionerna ligger kvar i databasen
 *
 * `to: null` betyder 410 Gone. Ta bort en rad för att återställa sidan.
 */
export const RETIRED_PAGES = [
  // Svartlistad av franska AMF 2025-04-10.
  { slug: 'pionex', from: '/ai-verktyg/ai-trading/pionex', to: '/ai-verktyg/ai-trading' },
  // Köpt av SoFi. Livehandel är inte öppen utanför USA.
  { slug: 'composer', from: '/ai-verktyg/ai-trading/composer', to: '/ai-verktyg/ai-trading' },
  // Nedlagd 2026-12-01, funktionen flyttad till ägaren Canva.
  { slug: 'removebg-bredig', from: '/ai-verktyg/removebg-bredig', to: '/ai-verktyg/canva-ai' },
  // Upphör 2026-12-31, ersätts av Lara Translate.
  { slug: 'modernmt', from: '/ai-verktyg/modernmt', to: '/ai-verktyg/oversattning' },
  // Avveckling meddelad 2026-03-05.
  { slug: 'drift', from: '/ai-verktyg/drift', to: '/ai-verktyg/kundservice' },
  // Stänger 2027-01-15.
  { slug: 'mem-ai', from: '/ai-verktyg/mem-ai', to: '/ai-verktyg/produktivitet' },
  // Basecamp finns kvar men har ingen egen inbyggd AI att recensera.
  { slug: 'basecamp-ai', from: '/ai-verktyg/basecamp-ai', to: '/ai-verktyg/projektledning' },
  // AI-verktyget Doc Assist är inte tillgängligt utanför USA.
  { slug: 'legalzoom-ai', from: '/ai-verktyg/legalzoom-ai', to: '/ai-verktyg/juridik' },
  // Nyhetssvep utan egen nyhet, ingen motsvarande sida.
  {
    slug: 'alibaba-nvidia-och-hugging-face-toppar-dygnets-ai-svep-oppna-modeller',
    from: '/alibaba-nvidia-och-hugging-face-toppar-dygnets-ai-svep-oppna-modeller',
    to: null,
  },
];

export const RETIRED_SLUGS = RETIRED_PAGES.map((p) => p.slug);

export const GONE_SLUGS = RETIRED_PAGES.filter((p) => !p.to).map((p) => p.slug);

export const retiredRedirects = RETIRED_PAGES.filter((p) => p.to).map((p) => ({
  source: p.from,
  destination: p.to,
  statusCode: 301,
}));

const TARGET_BY_PATH = new Map(retiredRedirects.map((r) => [r.source, r.destination]));

/** Gamla regler som pekade på en borttagen sida går direkt till slutmålet,
 *  annars blir det en kedja 301 → 301. */
export function resolveRetired(dest) {
  return TARGET_BY_PATH.get(String(dest ?? '').replace(/\/+$/, '')) ?? dest;
}
