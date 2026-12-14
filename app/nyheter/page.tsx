import type { Metadata } from 'next';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { ArticleCard, type ArticleCardData } from '@/components/ArticleCard';
import { FilterableGrid } from '@/components/FilterableGrid';
import { CategoryRowsSection } from '@/components/CategoryRowsSection';
import { getCategoryColumns } from '@/lib/categories';
import { readingTimeMinutes } from '@/lib/reading-time';
import { fetchAuthorsMap, type Author } from '@/lib/authors';
import { to } from '@/lib/links';

export const revalidate = 600;

// Samma gräns som startsidans FilterableGrid: tillräckligt för en första
// skärmfull + "Senaste inom varje kategori"-poolen under.
const INITIAL_GRID = 12;
const POOL_SIZE = 80;

const canonical = '/nyheter/';

export const metadata: Metadata = {
  title: 'AI-Nyheter — Det senaste inom artificiell intelligens',
  description:
    'Alla AI-nyheter på AI-Magasinet samlade på ett ställe: teknik & modeller, säkerhet & etik, lagstiftning, forskning, företag och samhällspåverkan. Uppdateras löpande.',
  alternates: {
    canonical,
    languages: { 'sv-SE': canonical },
  },
  openGraph: {
    title: 'AI-Nyheter — Det senaste inom artificiell intelligens',
    description: 'Alla AI-nyheter på AI-Magasinet samlade på ett ställe, uppdelat per ämnesområde.',
    url: canonical,
    type: 'website',
    images: [{ url: '/apple-icon.png' }],
  },
  twitter: { card: 'summary', images: ['/apple-icon.png'] },
};

type RawArticle = ArticleCardData & { content_mdx: string | null };

function withByline<T extends { author_slug?: string | null }>(
  rows: T[],
  authors: Map<string, Author>,
): (T & { author_name: string | null })[] {
  return rows.map((r) => ({
    ...r,
    author_name: r.author_slug ? authors.get(r.author_slug)?.name ?? null : null,
  }));
}

export default async function NyheterPage() {
  const [gridRes, poolRes, authorsMap, categoryColumns] = await Promise.all([
    supabase
      .from('articles')
      .select('slug,title,excerpt,featured_image,category,published_at,path,content_mdx,author_slug')
      .in('type', ['post', 'guide'])
      .not('path', 'like', '/ai-verktyg/%')
      .not('published_at', 'is', null)
      .order('published_at', { ascending: false })
      .limit(INITIAL_GRID),
    supabase
      .from('articles')
      .select('slug,title,excerpt,featured_image,category,published_at,path,author_slug')
      .eq('type', 'post')
      .not('path', 'like', '/ai-verktyg/%')
      .not('published_at', 'is', null)
      .order('published_at', { ascending: false })
      .limit(POOL_SIZE),
    fetchAuthorsMap(),
    getCategoryColumns(),
  ]);

  const grid: ArticleCardData[] = withByline(
    ((gridRes.data ?? []) as RawArticle[]).map((a) => {
      const { content_mdx, ...rest } = a;
      return { ...rest, reading_time: readingTimeMinutes(content_mdx) };
    }),
    authorsMap,
  );

  const pool: ArticleCardData[] = withByline((poolRes.data ?? []) as ArticleCardData[], authorsMap);

  const [hero, ...rest] = grid;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <header className="mb-10 border-b border-line pb-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
          ▍ Nyheter
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-fg sm:text-5xl">
          AI-Nyheter
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg-muted">
          Allt som händer inom AI, samlat och uppdelat per ämne — teknik &amp;
          modeller, säkerhet &amp; etik, lagstiftning, forskning, företag och
          samhällspåverkan. Uppdateras löpande.
        </p>

        {/* Snabbnav — hoppa direkt till ett ämnesområde (kategorihubben). */}
        <nav aria-label="Hoppa till ämnesområde" className="mt-6 flex flex-wrap gap-2">
          {categoryColumns.map((col) => (
            <Link
              key={col.category}
              href={to(col.href)}
              className="rounded-full border border-line bg-card px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              {col.label}
            </Link>
          ))}
        </nav>
      </header>

      {hero && (
        <section className="mb-14 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <ArticleCard a={hero} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {rest.slice(0, 2).map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        </section>
      )}

      <CategoryRowsSection
        pool={pool}
        limit={categoryColumns.length}
        title="▍ Senaste per ämnesområde"
      />

      <FilterableGrid initial={rest.slice(2)} startOffset={grid.length} pageSize={20} />
    </div>
  );
}
