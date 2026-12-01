import { supabase } from '@/lib/supabase';

// Färskhet räcker med 30 min — samma resonemang som sitemap.ts, men RSS-läsare
// pollar oftare så vi vill inte vara lika trög som sitemapens 1h.
export const revalidate = 1800;

const BASE = 'https://aimagasinet.se';
const SITE_TITLE = 'aimagasinet.se';
const SITE_DESCRIPTION = 'Nyheter, guider och verktygsjämförelser om AI.';

type FeedRow = {
  slug: string;
  title: string;
  excerpt: string | null;
  path: string;
  published_at: string | null;
  updated_at: string | null;
  content_updated_at?: string | null;
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function withTrailing(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

function toRfc822(value: string | null | undefined): string {
  const d = value ? new Date(value) : new Date();
  return Number.isNaN(d.getTime()) ? new Date().toUTCString() : d.toUTCString();
}

async function fetchFeedRows(): Promise<FeedRow[]> {
  const base = 'slug,title,excerpt,path,published_at,updated_at';
  const query = (cols: string) =>
    supabase
      .from('articles')
      .select(cols)
      .not('published_at', 'is', null)
      .order('published_at', { ascending: false })
      .limit(40);

  let res = await query(`${base},content_updated_at`);
  if (
    res.error &&
    (res.error.code === '42703' || /content_updated_at.*does not exist|does not exist.*content_updated_at/i.test(res.error.message))
  ) {
    res = await query(base);
  }
  if (res.error) console.error('[feed.xml] supabase error:', res.error.message);
  return (res.data ?? []) as unknown as FeedRow[];
}

export async function GET() {
  const rows = await fetchFeedRows();
  const now = new Date().toUTCString();

  const items = rows
    .filter((r) => r.path)
    .map((r) => {
      const url = `${BASE}${withTrailing(r.path)}`;
      const pubDate = toRfc822(r.content_updated_at ?? r.updated_at ?? r.published_at);
      const description = r.excerpt ? escapeXml(r.excerpt) : '';
      return `    <item>
      <title>${escapeXml(r.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${description}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${BASE}/</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>sv-SE</language>
    <lastBuildDate>${now}</lastBuildDate>
    <atom:link href="${BASE}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
