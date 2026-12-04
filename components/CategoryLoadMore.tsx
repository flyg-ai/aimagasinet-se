'use client';

import { useState } from 'react';
import { ArticleCard, type ArticleCardData } from '@/components/ArticleCard';

type Props = {
  category: string;
  initial: ArticleCardData[];
  pageSize: number;
  total: number;
};

/** Plain "Ladda fler" grid scoped to a single category — the kategori hub
 *  pages don't need filter pills (the slug already picks the category), so
 *  this is a trimmed-down sibling of FilterableGrid hitting the same
 *  /api/articles?category= endpoint. */
export function CategoryLoadMore({ category, initial, pageSize, total }: Props) {
  const [items, setItems] = useState(initial);
  const [offset, setOffset] = useState(initial.length);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(initial.length >= total);
  const [err, setErr] = useState<string | null>(null);

  async function loadMore() {
    if (loading || done) return;
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch(`/api/articles?offset=${offset}&limit=${pageSize}&category=${category}`);
      const json = await res.json();
      if (!res.ok || json.error) throw new Error(json.error ?? `HTTP ${res.status}`);
      const fresh = json.articles as ArticleCardData[];
      setItems((prev) => [...prev, ...fresh]);
      setOffset((o) => o + fresh.length);
      if (fresh.length < pageSize) setDone(true);
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <ArticleCard key={a.slug} a={a} />
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3">
        {!done ? (
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent-fg transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Laddar…
              </>
            ) : (
              <>
                Ladda fler <span aria-hidden>↓</span>
              </>
            )}
          </button>
        ) : (
          <p className="font-mono text-[11px] uppercase tracking-wider text-fg-faint">
            Inga fler artiklar
          </p>
        )}
        {err && <p className="text-sm text-rose-600">Kunde inte hämta fler: {err}</p>}
      </div>
    </>
  );
}
