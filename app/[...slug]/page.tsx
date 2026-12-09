import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { ArticleCardData } from '@/components/ArticleCard';
import { ArticleTemplate } from '@/components/templates/ArticleTemplate';
import {
  HubTemplate,
  type HubChild,
} from '@/components/templates/HubTemplate';
import { ReviewTemplate } from '@/components/templates/ReviewTemplate';
import { loadRelatedArticles } from '@/lib/related-articles';
import { YrkesHubTemplate } from '@/components/templates/YrkesHubTemplate';
import {
  StandalonePageTemplate,
  STANDALONE_RELATED_PARENT,
  STANDALONE_CURATED_SLUGS,
} from '@/components/templates/StandalonePageTemplate';
import { MasterHubTemplate } from '@/components/templates/MasterHubTemplate';
import { ForetagHubTemplate } from '@/components/templates/ForetagHubTemplate';
import {
  YrkesRollTemplate,
  getYrkesRollSpec,
} from '@/components/templates/YrkesRollTemplate';
import { GratisHubTemplate } from '@/components/templates/GratisHubTemplate';
import { AboutTemplate } from '@/components/templates/AboutTemplate';
import { ContactTemplate } from '@/components/templates/ContactTemplate';
import { GuideHubTemplate } from '@/components/templates/GuideHubTemplate';
import { parseRating, toolNameFromTitle } from '@/lib/rating';
import { categoryLabel } from '@/components/CategoryBadge';
import { fetchAuthor, fetchAuthorsMap } from '@/lib/authors';
import { classify, CURATED_HUB_TOOL_SLUGS } from '@/lib/route-kind';
import { contentModifiedIso } from '@/lib/format-date';

export const revalidate = false;

/** Maps a hub's slug to the news `articles.category` it should show a
 *  "Senaste nytt"-carousel for in HubTemplate. Only hubs with a clean 1:1
 *  match against the site's small, broad category taxonomy (see
 *  `categories` table) are listed here — most tool hubs don't have a
 *  matching news category yet, so they simply render without the carousel. */
const HUB_NEWS_CATEGORY: Record<string, string> = {
  'ai-sakerhet': 'ai-sakerhet-etik',
};

type Props = { params: { slug: string[] } };

// Base columns guaranteed to exist on `articles`. `affiliate_url` is only
// available after migration 0003_affiliate.sql is applied — we tack it on
// optionally via `selectCards()` and fall back gracefully if the column is
// missing, so the page never breaks just because the DDL hasn't been run.
const CARD_COLS =
  'slug,title,excerpt,featured_image,category,published_at,path';

function pathFromParams(segs: string[]): string {
  return '/' + segs.map(decodeURIComponent).join('/');
}

/** cache() dedupliceras per rendering. Utan den korde bade generateMetadata
 *  och sidkomponenten var sin identiska fraga som hamtar hela raden, inklusive
 *  content_mdx pa upp mot 10 kB — tva gangers arbete for varje sidvisning.
 *  Next dedupliceras bara fetch(), inte Supabase-anrop. */
const getArticle = cache(async (path: string) => {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('path', path)
    .maybeSingle();
  if (error) console.error('[getArticle] supabase error:', error.message);
  return data;
});

/** Select cards, optionally with affiliate_url + content_mdx. Retries without
 *  affiliate_url on "column does not exist" errors. */
async function selectCards(opts: {
  parentSlug: string;
  excludeSlug?: string;
  withContent?: boolean;
}) {
  const extra = (opts.withContent ? ',content_mdx' : '');
  const tryQuery = async (withAffiliate: boolean) => {
    const cols = CARD_COLS + (withAffiliate ? ',affiliate_url' : '') + extra;
    let q = supabase
      .from('articles')
      .select(cols)
      .eq('parent_slug', opts.parentSlug)
      .not('published_at', 'is', null)
      .order('title', { ascending: true });
    if (opts.excludeSlug) q = q.neq('slug', opts.excludeSlug);
    return q;
  };

  let { data, error } = await tryQuery(true);
  if (error && /affiliate_url/.test(error.message)) {
    console.warn(
      '[selectCards] affiliate_url column missing — apply supabase/migrations/0003_affiliate.sql via Supabase Dashboard → SQL Editor to enable affiliate CTAs. Falling back without it.'
    );
    ({ data, error } = await tryQuery(false));
  }
  if (error) {
    console.error('[selectCards] supabase error:', error.message);
    return [];
  }
  return (data ?? []) as unknown as (ArticleCardData & {
    content_mdx?: string | null;
  })[];
}

async function getChildren(parentSlug: string): Promise<ArticleCardData[]> {
  return await selectCards({ parentSlug });
}

async function getHubChildren(parentSlug: string): Promise<HubChild[]> {
  // Fetches content_mdx for two reasons:
  //   1. rating parser scans the body for "X/10" markers
  //   2. ReviewsSection (HubTemplate, bottom of page) extracts an analysis
  //      snippet per child for the review-card grid
  const rows = await selectCards({ parentSlug, withContent: true });
  return rows.map(({ content_mdx, ...rest }) => ({
    ...rest,
    content_mdx: content_mdx ?? null,
    rating: parseRating(content_mdx ?? null),
  }));
}

/** Fetch a hand-picked set of tool reviews by slug for a curated subcategory
 *  hub (SUBHUB_TOOL_SLUGS). Same shape as getHubChildren — content_mdx drives
 *  rating + ReviewsSection snippet. Order is irrelevant: HubTemplate re-sorts
 *  the topplistan by score. */
async function getCuratedChildren(slugs: string[]): Promise<HubChild[]> {
  const tryQuery = async (withAffiliate: boolean) => {
    const cols = CARD_COLS + (withAffiliate ? ',affiliate_url' : '') + ',content_mdx';
    let q = supabase.from('articles').select(cols).in('slug', slugs);
    // Dev-undantag (samma mönster som notFound-checken ovan): låter en lokalt
    // granskad hub visa sin topplista även innan recensionerna publiceras.
    if (process.env.NODE_ENV !== 'development') q = q.not('published_at', 'is', null);
    return q;
  };
  let { data, error } = await tryQuery(true);
  if (error && /affiliate_url/.test(error.message)) {
    ({ data, error } = await tryQuery(false));
  }
  if (error) {
    console.error('[getCuratedChildren] supabase error:', error.message);
    return [];
  }
  const rows = (data ?? []) as unknown as (ArticleCardData & {
    content_mdx?: string | null;
  })[];
  return rows.map(({ content_mdx, ...rest }) => ({
    ...rest,
    content_mdx: content_mdx ?? null,
    rating: parseRating(content_mdx ?? null),
  }));
}

async function getSiblings(parentSlug: string | null, excludeSlug: string) {
  if (!parentSlug) return [];
  return await selectCards({ parentSlug, excludeSlug });
}

/** AI-detektorer (gptzero, originality-ai, winston-ai, zerogpt, copyleaks) delar
 *  parent_slug "ai-text-verktyg" med AI-textgenererare (chatgpt, claude, …), så
 *  standard-siblings (alfabetiskt inom samma parent_slug) kan visa ChatGPT som
 *  "alternativ" till en detektor. Styr om till samma syfte för dessa slugs. */
const AI_DETECTION_SLUGS = ['gptzero', 'originality-ai', 'winston-ai', 'zerogpt', 'copyleaks'];
const REVIEW_ALTERNATIVES_OVERRIDE: Record<string, string[]> = Object.fromEntries(
  AI_DETECTION_SLUGS.map((slug) => [slug, AI_DETECTION_SLUGS])
);

async function getSiblingsBySlugs(slugs: string[], excludeSlug: string): Promise<ArticleCardData[]> {
  const tryQuery = async (withAffiliate: boolean) => {
    const cols = CARD_COLS + (withAffiliate ? ',affiliate_url' : '');
    return supabase
      .from('articles')
      .select(cols)
      .in('slug', slugs)
      .neq('slug', excludeSlug)
      .not('published_at', 'is', null)
      .order('title', { ascending: true });
  };
  let { data, error } = await tryQuery(true);
  if (error && /affiliate_url/.test(error.message)) {
    ({ data, error } = await tryQuery(false));
  }
  if (error) {
    console.error('[getSiblingsBySlugs] supabase error:', error.message);
    return [];
  }
  return (data ?? []) as unknown as ArticleCardData[];
}

/** Same-category published posts for the ArticleTemplate sidebar
 *  ("Relaterade artiklar"). Excludes the current article. */
async function getRelated(category: string | null, excludeSlug: string): Promise<ArticleCardData[]> {
  if (!category) return [];
  const { data, error } = await supabase
    .from('articles')
    .select(CARD_COLS)
    .eq('category', category)
    .eq('type', 'post')
    .neq('slug', excludeSlug)
    .not('published_at', 'is', null)
    .order('published_at', { ascending: false })
    .limit(6);
  if (error) { console.error('[getRelated] supabase error:', error.message); return []; }
  return (data ?? []) as unknown as ArticleCardData[];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = pathFromParams(params.slug);
  const a = await getArticle(path);
  if (!a) return {};
  const depth = path.split('/').filter(Boolean).length;
  const kind = classify(path, depth, a.type, a.slug, a.parent_slug).kind;

  // Per-template title formatting. Description defaults to excerpt across the
  // board — seo_description wins if explicitly set in the DB.
  const description = a.seo_description || a.excerpt || undefined;
  const year = new Date().getFullYear();

  // Review pages: skräddarsydd seo_title vinner om den finns — manuellt
  // skriven per sida, ~60 tecken, variation tillåten mellan sidor. Bara
  // recensioner utan egen seo_title faller tillbaka på det generiska
  // "[Verktyg] Recension [År]"-formatet. Andra mallar prioriterar seo_title
  // på samma sätt, med artikeltitel som sista utväg. Site-name-suffixet
  // " | AI-Magasinet" läggs på automatiskt av metadata.title.template i
  // layout.tsx — don't include it here.
  //
  // Bakgrund: det generiska formatet gav flera recensioner stora
  // visningstal men nära-noll CTR (t.ex. suno-ai: ~13 000 visningar/månad,
  // i praktiken noll klick) — ett tecken på att enbart varumärkesnamnet
  // inte lockar klick. 2026-10-09: flippade default till att skrivna
  // titlar alltid vinner, i stället för en allowlist av undantag.
  let title: string;
  if (a.seo_title) {
    title = a.seo_title;
  } else if (kind === 'review') {
    title = `${toolNameFromTitle(a.title)} Recension ${year}`;
  } else {
    title = a.title;
  }

  // Canonical / hreflang carry the trailing-slash form (next.config.mjs
  // has trailingSlash: true) so both the canonical link and the
  // hreflang alternate point to the served URL, never the 308-source.
  const canonicalPath = a.path === '/' || a.path.endsWith('/') ? a.path : `${a.path}/`;

  // Next.js *replaces* parent openGraph entirely (no deep merge), so we
  // always emit an image.
  //
  // og_image ar den genererade delningsbilden (scripts/generate-og-images.ts).
  // featured_image gar inte att aterbruka for det: ReviewTemplate renderar den
  // som kvadratisk logotyp pa verktygssidor, inte som banner. Utan nagondera
  // faller vi tillbaka pa sajtikonen, vilket gjorde att 293 verktygssidor
  // visade AI-Magasinets logga nar de delades.
  //
  // Kolumnen finns forst efter migration 0020; dessforinnan ar den undefined
  // och kedjan faller igenom till ikonen som tidigare.
  const ogImage = a.featured_image ?? a.og_image ?? '/apple-icon.png';

  // Google News: news_keywords = kategori + taggar (endast för nyhetsinlägg).
  const newsKeywords =
    a.type === 'post'
      ? [a.category ? categoryLabel(a.category) : null, ...(a.tags ?? [])]
          .filter(Boolean)
          .join(', ')
      : '';

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: { 'sv-SE': canonicalPath },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: canonicalPath,
      siteName: 'AI-Magasinet',
      locale: 'sv_SE',
      publishedTime: a.published_at || undefined,
      modifiedTime: contentModifiedIso(a) || a.published_at || undefined,
      section: a.category ? categoryLabel(a.category) : undefined,
      tags: a.tags ?? undefined,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    ...(newsKeywords ? { other: { news_keywords: newsKeywords } } : {}),
  };
}

/** Utan den har exporten ar rutten dynamiskt renderad — `ƒ /[...slug]` i
 *  bygglistan — och da har `revalidate = 300` ingen verkan alls. Varje
 *  sidvisning kordes mot Supabase och renderades om, vilket syntes rakt av i
 *  Vercels Fluid CPU: taket for gratisplanen slogs i pa en sajt med ett par
 *  hundra besok om dagen.
 *
 *  Med listan pa plats forrenderas sidorna vid bygget och revalideras var
 *  femte minut. `dynamicParams` ar sant som standard, sa artiklar som cronen
 *  publicerar mellan tva bygganden renderas pa forsta traffen och cachas
 *  darefter — de behover inte finnas i listan. */
export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  const rows: { path: string }[] = [];
  // PostgREST tar max 1000 rader per svar.
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase
      .from('articles')
      .select('path')
      .not('published_at', 'is', null)
      .order('path')
      .range(from, from + 999);
    if (error) {
      // Bygget ska inte falla om databasen strular — utan lista blir rutten
      // dynamisk igen, vilket ar samma lage som innan.
      console.error('[generateStaticParams] supabase error:', error.message);
      break;
    }
    rows.push(...((data ?? []) as { path: string }[]));
    if (!data || data.length < 1000) break;
  }
  return rows
    .map((r) => r.path.split('/').filter(Boolean))
    .filter((segs) => segs.length > 0)
    .map((slug) => ({ slug }));
}

export default async function CatchAllPage({ params }: Props) {
  const path = pathFromParams(params.slug);
  const a = await getArticle(path);
  if (!a) notFound();
  // Opublicerat ska inte na lasare. Ingen nyckelkontroll har: att lasa
  // searchParams gor hela rutten dynamiskt renderad och slar ut revalidate=300
  // for samtliga artiklar. Utkast lases pa /utkast/[slug] i stallet.
  // I lokal utveckling (next dev) visas utkast också, så att de går att se på localhost.
  if (!a.published_at && process.env.NODE_ENV !== 'development') notFound();

  const depth = path.split('/').filter(Boolean).length;
  const decision = classify(path, depth, a.type, a.slug, a.parent_slug);


  if (decision.kind === 'about') {
    const authorsMap = await fetchAuthorsMap();
    // Render the editorial team in the order they appear in the
    // authors table — chefredaktör first by virtue of seed order.
    const orderedSlugs = ['nicklas-hallberg', 'erik-lindgren', 'sara-nilsson'];
    const authors = orderedSlugs
      .map((s) => authorsMap.get(s))
      .filter((x): x is NonNullable<typeof x> => x !== undefined);
    return <AboutTemplate article={a} authors={authors} />;
  }

  if (decision.kind === 'contact') {
    return <ContactTemplate article={a} />;
  }

  if (decision.kind === 'guideHub') {
    // Children of /ai-guiden fill the featured + grid; latest posts in
    // the ai-guiden category fill the bottom row.
    const [guides, latestRes] = await Promise.all([
      getChildren('ai-guiden'),
      supabase
        .from('articles')
        .select(CARD_COLS)
        .eq('category', 'ai-guiden')
        .eq('type', 'post')
        .order('published_at', { ascending: false })
        .limit(6),
    ]);
    const latest = (latestRes.data ?? []) as unknown as ArticleCardData[];
    return <GuideHubTemplate article={a} guides={guides} latest={latest} />;
  }

  if (decision.kind === 'masterHub') {
    return <MasterHubTemplate article={a} />;
  }

  if (decision.kind === 'foretagHub') {
    // Static category + yrke grids live in the template now; no DB fetch.
    return <ForetagHubTemplate article={a} />;
  }

  if (decision.kind === 'yrkesHub') {
    return <YrkesHubTemplate article={a} />;
  }

  if (decision.kind === 'yrkesRoll') {
    const spec = getYrkesRollSpec(a.slug)!;
    return <YrkesRollTemplate article={a} spec={spec} />;
  }

  if (decision.kind === 'gratisHub') {
    return <GratisHubTemplate article={a} />;
  }


  if (decision.kind === 'hub') {
    // Always render HubTemplate for hub-classified paths — the template
    // gracefully skips the Ranking/BestInTest/Comparison sections when
    // items + virtuals is empty (e.g. depth-5 yrke pages whose topplista
    // is baked into content_mdx and rendered via the editorial body).
    // Curated hubs (subcategory hubs + the two parent nav-hubs) pull a
    // hand-picked tool subset by slug; every other hub pulls its DB children
    // by parent_slug.
    const curated = CURATED_HUB_TOOL_SLUGS[a.path];
    const newsCategory = HUB_NEWS_CATEGORY[a.slug];
    const [items, newsRes] = await Promise.all([
      curated ? getCuratedChildren(curated) : getHubChildren(a.slug),
      newsCategory
        ? supabase
            .from('articles')
            .select(CARD_COLS)
            .eq('category', newsCategory)
            .eq('type', 'post')
            .not('published_at', 'is', null)
            .order('published_at', { ascending: false })
            .limit(8)
        : Promise.resolve({ data: null }),
    ]);
    const news = (newsRes.data ?? []) as unknown as ArticleCardData[];
    return <HubTemplate article={a} items={items} news={news} />;
  }

  if (decision.kind === 'review') {
    const overrideSlugs = REVIEW_ALTERNATIVES_OVERRIDE[a.slug];
    const [siblings, related] = await Promise.all([
      overrideSlugs ? getSiblingsBySlugs(overrideSlugs, a.slug) : getSiblings(a.parent_slug, a.slug),
      loadRelatedArticles(a.path, a.slug),
    ]);
    return <ReviewTemplate article={a} siblings={siblings} related={related} />;
  }

  if (decision.kind === 'standalone') {
    // Three ways to populate the sidebar's "Relaterade verktyg":
    //  1. STANDALONE_CURATED_SLUGS gives an exact hand-picked slug list —
    //     used when sibling/parent-child defaults aren't relevant enough
    //     (e.g. the GEO guide should show SEO tools, not other ai-guiden
    //     pages).
    //  2. STANDALONE_RELATED_PARENT maps the slug to a parent_slug whose
    //     children fill the list (used by depth-1 longreads).
    //  3. Otherwise, fall back to the article's own siblings. Lets us add
    //     new standalone trees (/ai-guiden/*) without expanding the map.
    const curatedSlugs = STANDALONE_CURATED_SLUGS[a.slug];
    const relatedParent = STANDALONE_RELATED_PARENT[a.slug];
    const related = curatedSlugs
      ? await getCuratedChildren(curatedSlugs)
      : relatedParent
        ? await getChildren(relatedParent)
        : await getSiblings(a.parent_slug, a.slug);
    const author = a.author_slug ? await fetchAuthor(a.author_slug) : null;
    return <StandalonePageTemplate article={a} related={related} author={author} />;
  }

  const [children, author, related] = await Promise.all([
    getChildren(a.slug),
    a.author_slug ? fetchAuthor(a.author_slug) : Promise.resolve(null),
    getRelated(a.category, a.slug),
  ]);
  return <ArticleTemplate article={a} items={children} author={author} related={related} />;
}
