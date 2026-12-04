import { supabase } from '@/lib/supabase';

export type Column = {
  /** Article category slug — matches the DB. */
  category: string;
  /** Display name in the column header / nav pill. */
  label: string;
  /** Tailwind bg-* for the header bar. */
  headerBg: string;
  /** Path the header links to (usually /kategori/<slug>). */
  href: string;
};

/** ai-nyheter är en blandad hink utan egen hub (301:ad till /nyheter, se
 *  next.config.mjs) — visas aldrig som en egen sektion/pill. */
const EXCLUDED_SLUGS = new Set(['ai-nyheter']);

/** Kuraterad ordning + färg för de kategorier som redan finns, så utseendet
 *  inte skiftar när det här blir databasdrivet istället för hårdkodat. En ny
 *  kategori som läggs till i `categories`-tabellen hamnar sist, sorterad på
 *  namn, med en färg vald deterministiskt från FALLBACK_COLORS nedan — ingen
 *  kodändring krävs för att den ska dyka upp här. */
const PREFERRED: Record<string, { order: number; headerBg: string }> = {
  'teknik-modeller': { order: 0, headerBg: 'bg-cyan-700' },
  'ai-sakerhet-etik': { order: 1, headerBg: 'bg-rose-600' },
  'foretag-aktorer': { order: 2, headerBg: 'bg-slate-700' },
  'forskning-utveckling': { order: 3, headerBg: 'bg-emerald-700' },
  'lagstiftning-policy': { order: 4, headerBg: 'bg-amber-700' },
  'samhalle-paverkan': { order: 5, headerBg: 'bg-violet-700' },
};

const FALLBACK_COLORS = [
  'bg-blue-700', 'bg-fuchsia-700', 'bg-orange-700', 'bg-teal-700', 'bg-pink-700', 'bg-lime-700',
];

function hashColor(slug: string): string {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return FALLBACK_COLORS[h % FALLBACK_COLORS.length];
}

/** De riktiga nyhetssektionerna, hämtade från `categories`-tabellen — inte
 *  hårdkodade. Pass `limit` för att bara visa de N först-kuraterade (t.ex.
 *  homepages 3-kolumnsremsa); utelämna för alla (t.ex. /nyheter). */
export async function getCategoryColumns(limit?: number): Promise<Column[]> {
  const { data, error } = await supabase.from('categories').select('slug,name').order('name');
  if (error) {
    console.error('[getCategoryColumns] supabase error:', error.message);
    return [];
  }

  const rows = (data ?? []).filter((c) => !EXCLUDED_SLUGS.has(c.slug));
  const columns: Column[] = rows
    .map((c) => ({
      category: c.slug,
      label: c.name,
      headerBg: PREFERRED[c.slug]?.headerBg ?? hashColor(c.slug),
      href: `/kategori/${c.slug}`,
      _order: PREFERRED[c.slug]?.order ?? 100,
    }))
    .sort((a, b) => a._order - b._order || a.label.localeCompare(b.label, 'sv'))
    .map(({ _order, ...col }) => col);

  return limit ? columns.slice(0, limit) : columns;
}
