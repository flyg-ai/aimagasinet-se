import Link from 'next/link';
import type { Article } from '@/lib/supabase';
import { ForetagYrkeSearch, type YrkeLink } from '@/components/ForetagYrkeSearch';

/** B2B entry page for /ai-verktyg/foretag. Leads with the editorial SEO body
 *  (content_mdx) — tool guidance, startpaket, statistik, GDPR/EU AI Act m.m.
 *  A searchable yrke grid follows lower on the page as a secondary nav aid.
 *  The old top-of-page category grid was removed 2026-11-23: it duplicated
 *  the main /ai-verktyg/ hub 1:1 with zero added content. */

/** Exporterad så MasterHubTemplate (/ai-verktyg/) kan återanvända samma
 *  yrke-sök-sektion — se components/templates/MasterHubTemplate.tsx. */
export const YRKEN: YrkeLink[] = [
  { label: 'Lärare/pedagog', href: '/ai-verktyg/larare/', kw: 'lärare pedagog skola utbildning undervisning' },
  { label: 'Advokat/jurist', href: '/ai-verktyg/juridik/', kw: 'advokat jurist juridik avtal' },
  { label: 'Revisor', href: '/ai-verktyg/redovisning/', kw: 'revisor revision ekonomi' },
  { label: 'Bokförare', href: '/basta-bokforingsprogram-med-ai-2026/', kw: 'bokförare bokföring ekonomi' },
  { label: 'Marknadsförare', href: '/ai-verktyg/marknadsforing/', kw: 'marknadsförare marknadsföring content seo annonser' },
  { label: 'Säljare', href: '/basta-ai-verktyg-for-salj-2026/', kw: 'säljare försäljning sälj crm account' },
  { label: 'HR-ansvarig', href: '/ai-verktyg/hr/', kw: 'hr personal medarbetare human resources onboarding' },
  { label: 'Fotograf', href: '/ai-verktyg/fotograf/', kw: 'fotograf video foto bild film' },
  { label: 'Designer', href: '/basta-ai-verktyg-for-designers-2026/', kw: 'designer design grafik ui ux' },
  { label: 'Utvecklare', href: '/ai-verktyg/ai-kod-verktyg/', kw: 'utvecklare programmerare kod developer engineer' },
  { label: 'Kundtjänstmedarbetare', href: '/ai-verktyg/kundservice/', kw: 'kundtjänst kundservice support' },
  { label: 'Rekryterare', href: '/ai-verktyg/rekrytering/', kw: 'rekryterare rekrytering talent sourcing' },
];

export function ForetagHubTemplate({ article: a }: { article: Article }) {
  return (
    <article className="bg-page text-fg">
      <Hero />
      <EditorialBody html={a.content_mdx} />
      <ForetagYrkeSearch yrken={YRKEN} />
    </article>
  );
}

function Hero() {
  return (
    <header className="relative overflow-hidden border-b border-line bg-gradient-to-br from-slate-100 via-card to-muted">
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pt-12">
        <nav
          aria-label="Brödsmulor"
          className="mb-8 font-mono text-[11px] font-semibold uppercase tracking-wider text-fg-subtle"
        >
          <Link href="/" className="hover:text-sky-700">Hem</Link>
          <span className="mx-2 text-line-strong">›</span>
          <Link href="/ai-verktyg" className="hover:text-sky-700">AI-verktyg</Link>
          <span className="mx-2 text-line-strong">›</span>
          <span className="text-fg-muted">För företag</span>
        </nav>

        <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-800">
          <span aria-hidden>◧</span> B2B · {YRKEN.length} yrken · uppdaterad november 2026
        </span>

        <h1 className="mt-6 max-w-4xl text-balance text-4xl font-black uppercase leading-[1.05] tracking-tight text-fg sm:text-5xl lg:text-6xl">
          AI för företag 2026
        </h1>

        <p className="mt-6 max-w-3xl text-balance text-lg leading-relaxed text-fg-subtle">
          Vilka AI-verktyg är faktiskt värda att betala för, och vilka klarar
          sig på gratisplanen? Vi går igenom verktygen efter användningsområde,
          vad svensk statistik faktiskt visar om AI-användningen i företag,
          och vad du behöver tänka på kring GDPR och EU:s AI-förordning.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 font-mono text-[11px] font-semibold uppercase tracking-wider text-fg-subtle">
          <span className="inline-flex items-center gap-2"><span aria-hidden className="text-sky-700">◧</span> För nordiska företag</span>
          <span className="inline-flex items-center gap-2"><span aria-hidden className="text-fg-faint">⊙</span> Oberoende test</span>
          <span className="inline-flex items-center gap-2"><span aria-hidden className="text-fg-faint">⚙</span> GDPR-fokus</span>
        </div>
      </div>
    </header>
  );
}

function EditorialBody({ html }: { html: string | null }) {
  if (!html) return null;
  const clean = html
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  return (
    <section
      aria-labelledby="editorial"
      className="mx-auto max-w-3xl px-4 pb-20 pt-10 sm:px-6"
    >
      <h2 id="editorial" className="sr-only">AI för företag — guide</h2>
      <div className="magazine-prose">
        <div
          className="
            prose prose-lg max-w-none
            prose-headings:font-black prose-headings:tracking-tight prose-headings:text-fg prose-headings:break-words prose-headings:[overflow-wrap:anywhere]
            prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-2xl prose-h2:uppercase prose-h2:border-l-4 prose-h2:border-sky-500 prose-h2:pl-4
            prose-h3:mt-8 prose-h3:mb-2 prose-h3:text-xl prose-h3:font-bold
            prose-p:text-fg-muted prose-p:leading-[1.85] prose-p:text-[17px]
            prose-a:text-sky-700 prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
            prose-strong:font-bold prose-strong:text-fg
            prose-li:text-fg-muted prose-li:leading-[1.75] prose-li:marker:text-sky-500
            prose-blockquote:not-italic prose-blockquote:border-l-4 prose-blockquote:border-sky-300 prose-blockquote:bg-sky-50/40 prose-blockquote:px-6 prose-blockquote:py-2 prose-blockquote:font-medium prose-blockquote:text-fg
            prose-hr:my-12 prose-hr:border-line
            prose-img:rounded-xl prose-img:border prose-img:border-line
          "
          dangerouslySetInnerHTML={{ __html: clean }}
        />
      </div>
    </section>
  );
}
