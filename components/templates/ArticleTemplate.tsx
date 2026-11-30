import Link from 'next/link';
import { to } from '@/lib/links';
import { CategoryBadge, categoryLabel, NewsNoticeBadge } from '@/components/CategoryBadge';
import { ArticleCard, type ArticleCardData } from '@/components/ArticleCard';
import { AuthorAvatar } from '@/components/AuthorAvatar';
import { JsonLd } from '@/components/JsonLd';
import { Toc } from '@/components/Toc';
import type { Article } from '@/lib/supabase';
import type { Author } from '@/lib/authors';
import { articleSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schemas';
import { FaqAccordion } from '@/components/FaqAccordion';
import { buildToc } from '@/lib/toc';
import { toolLinkCards } from '@/lib/article-html';
import { readingTimeMinutes } from '@/lib/reading-time';
import { Breadcrumb, buildCrumbs } from './Breadcrumb';
import { ArticleProse } from './ArticleProse';
import { ShareButtons } from '@/components/ShareButtons';
import { PreferredSourceButton } from '@/components/PreferredSourceButton';
import { GuideTools } from '@/components/ContentBlocks';
import { expandBlocks } from '@/lib/content-blocks';
import { loadReviewIndex } from '@/lib/review-refs';
import { contentModifiedIso } from '@/lib/format-date';

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' });
}
/** True when two ISO timestamps fall on the same calendar day — used to hide a
 *  redundant "Senast uppdaterad" when it equals the publish date. */
function sameDay(a: string, b: string): boolean {
  return new Date(a).toDateString() === new Date(b).toDateString();
}

/** Default template for posts and standalone pages (depth 1 or unknown).
 *  Tech-news layout: full-width hero image, lead + byline, prose body with a
 *  sticky ToC + related-articles sidebar on desktop. */
export async function ArticleTemplate({
  article: a,
  items,
  author,
  related,
}: {
  article: Article;
  items: ArticleCardData[];
  /** Joined from articles.author_slug → authors. */
  author?: Author | null;
  /** Same-category posts for the sidebar "Relaterade artiklar". */
  related?: ArticleCardData[];
}) {
  /** buildCrumbs bygger stigen ur URL-segmenten och slänger det sista. En
   *  artikel på toppnivå har bara ett segment och fick darfor noll brödsmulor
   *  — vilket betydde att samtliga nyhetsartiklar saknade både BreadcrumbList
   *  i schemat och den synliga stigen, eftersom Breadcrumb returnerar null på
   *  en tom lista.
   *
   *  Kategorin är den naturliga föräldern för dem: Start › Teknik & modeller ›
   *  artikeln. Kategorirutten finns på /kategori/<slug>. */
  const pathCrumbs = buildCrumbs(a.path);
  const crumbs =
    pathCrumbs.length > 0
      ? pathCrumbs
      : a.category
        ? [{ label: categoryLabel(a.category), href: `/kategori/${a.category}` }]
        : [];
  const children = items;
  // Lästiden räknar blockens text som vanlig text (expandBlocks), inte JSON:en.
  const minutes = readingTimeMinutes(expandBlocks(a.content_mdx));
  // Share-knappar bara på riktiga nyheter/artiklar (type='post') — inte på
  // verktygsrecensioner eller sidor som också renderas via denna mall.
  const isPost = a.type === 'post';
  // Oskrivna, snabbt producerade nyhetsnotiser (byline "Redaktionen") får en
  // neutral badge så läsare kan skilja dem från signerade, researchade artiklar.
  const isNewsNotice = a.author_slug === 'redaktionen';

  // Inject heading ids (→ ToC anchors) and turn standalone internal tool links
  // into cards, in that order so the card transform sees the id-rewritten HTML.
  const toc = buildToc(a.content_mdx ?? '');
  // Ärligt ändringsdatum (title/content_mdx), inte radens updated_at som
  // bumpas av alla skrivningar. Visas bara om det är en annan dag än publicering.
  const modifiedIso = contentModifiedIso(a);
  // content_updated_at kan ligga FÖRE published_at (sattes under redigering
  // innan artikeln gick live) — visa bara "Uppdaterad" när den faktiska
  // ändringen skedde EFTER publicering, annars blir "Uppdaterad 18 nov /
  // Publicerad 19 nov" en förvirrande motsägelse för läsaren.
  const showUpdated = !!(
    modifiedIso &&
    a.published_at &&
    new Date(modifiedIso).getTime() > new Date(a.published_at).getTime() &&
    !sameDay(modifiedIso, a.published_at)
  );
  const bodyHtml = toolLinkCards(toc.html);
  // Recensionerna som topplistblocken och "Verktyg i guiden" visar — en fråga,
  // och betyget räknas som på recensionssidan (lib/review-score.ts).
  const reviews = await loadReviewIndex(a.content_mdx);

  // schema.org — Article + breadcrumb. keywords = category + tags so they
  // flow into the schema keywords.
  const schemaInput = {
    title: a.title,
    excerpt: a.excerpt,
    path: a.path,
    featured_image: a.featured_image,
    published_at: a.published_at,
    updated_at: modifiedIso,
    category: a.category,
    keywords: [a.category ? categoryLabel(a.category) : null, ...(a.tags ?? [])].filter(
      (x): x is string => !!x,
    ),
  };
  const schemas: unknown[] = [articleSchema(schemaInput, author ?? null)];
  if (crumbs.length > 0) {
    schemas.push(breadcrumbSchema([...crumbs, { label: a.title, href: a.path }]));
  }

  return (
    <article>
      <JsonLd data={schemas} />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <header>
        {a.featured_image && (
          <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 sm:pt-8">
            <div className="relative overflow-hidden rounded-2xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {/* Titeln som alt. Bilden ligger direkt ovanför H1:an med samma
                  text, så en skärmläsare hör den två gånger — men tom alt gör
                  omslaget osynligt för bildsök, och det är en trafikkälla vi
                  inte använder alls i dag. Avvägningen får gå åt det hållet. */}
              <img
                src={a.featured_image}
                alt={a.title}
                className="aspect-[16/9] max-h-[500px] w-full object-cover"
              />
              {/* Kategori-badge + lästid överst på bilden */}
              <div className="absolute inset-x-0 top-0 flex flex-wrap items-center gap-2 bg-gradient-to-b from-black/55 to-transparent p-4 sm:p-5">
                <CategoryBadge slug={a.category} size="sm" />
                {isNewsNotice && (
                  <span className="inline-block rounded-sm border border-white/30 bg-black/45 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    Nyhetsnotis
                  </span>
                )}
                <span className="rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  {minutes} min läsning
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="mx-auto max-w-3xl px-4 pb-10 pt-7 sm:px-6 sm:pt-9">
          <Breadcrumb crumbs={crumbs} />

          {/* När bild saknas: badge + lästid på rad ovanför H1 */}
          {!a.featured_image && (
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
              <CategoryBadge slug={a.category} />
              {isNewsNotice && <NewsNoticeBadge size="sm" />}
              <span className="font-mono text-xs uppercase tracking-wider text-fg-subtle">
                {minutes} min läsning
              </span>
            </div>
          )}

          <h1 className="text-balance break-words text-[32px] font-medium leading-[1.12] tracking-tight text-fg sm:text-[42px]">
            {a.title}
          </h1>

          {a.excerpt && (
            <p className="article-lead mt-5 text-balance text-lg leading-relaxed text-fg-subtle">
              {a.excerpt}
            </p>
          )}

          {/* Byline: avatar + namn + datum + senast uppdaterad */}
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5">
            {author && (
              <Link href={to(`/skribenter/${author.slug}/`)} className="flex items-center gap-3">
                <AuthorAvatar slug={author.slug} name={author.name} avatarUrl={author.avatar_url} size="md" />
                <span className="text-sm font-bold text-fg hover:text-accent">{author.name}</span>
              </Link>
            )}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-subtle">
              {showUpdated && modifiedIso && (
                <time dateTime={modifiedIso} className="font-mono font-semibold uppercase tracking-wider text-accent">
                  Uppdaterad {fmtDate(modifiedIso)}
                </time>
              )}
              {a.published_at && (
                <time dateTime={a.published_at} className="font-mono uppercase tracking-wider">
                  {showUpdated ? 'Publicerad ' : ''}{fmtDate(a.published_at)}
                </time>
              )}
            </div>
            <PreferredSourceButton />
          </div>

          {isPost && (
            <div className="mt-7 border-t border-line pt-5">
              <ShareButtons path={a.path} title={a.title} />
            </div>
          )}
        </div>
      </header>

      {/* ── Body + sidebar ───────────────────────────────────── */}
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12">
          <div className="min-w-0">
            <Toc items={toc.items} variant="mobile" />
            <ArticleProse html={bodyHtml} reviews={reviews} />
            <GuideTools tools={reviews.linked} />
          </div>

          {/* Sticky sidebar — ToC + relaterade */}
          <aside className="mt-10 lg:mt-0">
            <div className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
              <Toc items={toc.items} variant="sidebar" />
              {related && related.length > 0 && <RelatedList items={related} />}
            </div>
          </aside>
        </div>
      </div>

      {/* Vanliga frågor — innehållsmässigt hör den ihop med artikeltexten,
          så den ska komma före Taggar/Dela (sidfots-metadata), inte efter.
          Mallen saknade det här från början — FAQ renderades bara av
          hub-, recensions- och jämförelsemallarna, så alla artiklar av
          type='post' tappade både accordionet och FAQPage-schemat. */}
      {Array.isArray(a.faq) && a.faq.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
          <FaqAccordion items={a.faq} heading="Vanliga frågor" />
          <script
            type="application/ld+json"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(a.faq)) }}
          />
        </section>
      )}

      {(a.tags?.length > 0 || isPost) && (
        <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          {a.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-line pt-8">
              <span className="mr-2 font-mono text-xs uppercase tracking-wider text-fg-subtle">Taggar:</span>
              {a.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-sm border border-line bg-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {isPost && (
            <div className="mt-12 border-t border-line pt-7">
              <ShareButtons path={a.path} title={a.title} />
            </div>
          )}
        </div>
      )}

      {/* Underliggande sidor (standalone-sidor med barn) */}
      {children.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="mb-6 flex items-baseline justify-between border-b border-line pb-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-accent">
              ▍ Underliggande sidor
            </h2>
            <span className="text-xs text-fg-faint">{children.length} st</span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((c) => (
              <ArticleCard key={c.slug} a={c} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

/** Sidebar list of related (same-category) articles. */
function RelatedList({ items }: { items: ArticleCardData[] }) {
  return (
    <nav aria-label="Relaterade artiklar" className="rounded-xl border border-line bg-card p-5">
      <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600">
        Relaterade artiklar
      </p>
      <ul className="flex flex-col divide-y divide-line">
        {items.map((r) => (
          <li key={r.slug} className="py-3 first:pt-0 last:pb-0">
            <Link href={to(r.path)} className="group block">
              <span className="block text-sm font-bold leading-snug text-fg group-hover:text-indigo-700">
                {r.title}
              </span>
              {r.published_at && (
                <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-fg-faint">
                  {fmtDate(r.published_at)}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
