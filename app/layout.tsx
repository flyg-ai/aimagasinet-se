import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Link from 'next/link';
import { Analytics } from '@vercel/analytics/next';
import { supabase } from '@/lib/supabase';
import { BreakingTicker } from '@/components/BreakingTicker';
import { SiteNav } from '@/components/SiteNav';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { ChromeFrame } from '@/components/ChromeFrame';
import { IframeAutoHeight } from '@/components/IframeAutoHeight';
import { JsonLd } from '@/components/JsonLd';
import { organizationSchema, websiteSchema } from '@/lib/schemas';
import './globals.css';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://aimagasinet.se'),
  title: {
    default: 'AI-Magasinet — AI-verktyg, nyheter och recensioner på svenska',
    template: '%s | AI-Magasinet',
  },
  description:
    'AI-Magasinet är ditt svenska magasin om AI: verktygsrecensioner, djupgående guider och nyheter.',
  // Self-referencing hreflang — the site is Swedish-only, so we just
  // declare sv-SE for every URL by default. Per-page metadata overrides
  // alternates when needed (currently only on article pages, which
  // re-emit canonical + languages.sv for their own slug).
  alternates: {
    canonical: '/',
    languages: { 'sv-SE': '/' },
    types: { 'application/rss+xml': '/feed.xml' },
  },
  openGraph: {
    siteName: 'AI-Magasinet',
    locale: 'sv_SE',
    type: 'website',
    images: [{ url: '/apple-icon.png', width: 180, height: 180 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@aimagasinet',
    creator: '@aimagasinet',
  },
  // Tell crawlers it's OK to follow + index by default. Individual
  // route segments can override via their own metadata.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  verification: { google: 'ye7hITIWlBlXLlI1bjbdnrntr3Go0hp_mygP9ua4Buc' },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const tickerRes = await supabase
    .from('articles')
    .select('slug,title,path')
    // Bara riktiga nyheter/artiklar i tickern — inte hubbar/recensioner eller
    // yrkes-guiderna (type='post' men under /ai-verktyg/).
    .eq('type', 'post')
    .not('path', 'like', '/ai-verktyg/%')
    .not('published_at', 'is', null)
    .order('published_at', { ascending: false })
    .limit(8);

  const tickerItems = tickerRes.data ?? [];

  return (
    <html lang="sv" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        {/* Verifiering av sajten hos Impact (affiliatenätverket). Impacts
            egen kod använder attributet value; content finns med för
            verktyg som bara läser det. */}
        <meta name="impact-site-verification" {...{ value: 'dba6fd3a-fe21-4a54-913f-911651fd5d3f' }} content="dba6fd3a-fe21-4a54-913f-911651fd5d3f" />
      </head>
      <body className="min-h-screen bg-page font-sans text-fg">
        {/* Global JSON-LD — Organization + WebSite (with SearchAction).
            Article / Review / Breadcrumb schemas are emitted by the
            individual templates that own each entity type. */}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <IframeAutoHeight />

        <ChromeFrame
          tickerTop={
            <>
              {/* 0. Brand accent line — 3px gradient hairline at the very top.
                  Purely decorative (aria-hidden); sits above the ticker. */}
              <div
                aria-hidden
                className="h-[3px] w-full bg-gradient-to-r from-indigo-600 via-cyan-500 to-indigo-600"
              />

              {/* 1. Breaking-news ticker — desktop keeps it at the very top.
                  On mobile it's hidden here and re-rendered under the header. */}
              <div className="hidden md:block">
                <BreakingTicker items={tickerItems} />
              </div>
            </>
          }
          header={
            /* 2. Sticky header — explicit bg-white (not bg-overlay) and
                 hardcoded zinc-900 wordmark so the wordmark doesn't disappear
                 into a translucent background or fail on a CSS-var regression. */
            <header className="sticky top-0 z-40 border-b border-line bg-white">
              <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-6 sm:px-6 sm:py-8">
                <Link
                  href="/"
                  className="group flex shrink-0 items-center gap-2.5 text-3xl font-black tracking-tight sm:gap-3 sm:text-4xl"
                >
                  {/* indigo-600 matches the brand color the user wants on the
                      AI badge. Hardcoded so the badge doesn't depend on the
                      CSS-var-backed bg-accent token (which has regressed before). */}
                  <span className="rounded-md bg-indigo-600 px-2.5 py-1 text-xl font-black text-white sm:text-2xl">
                    AI
                  </span>
                  <span className="font-black uppercase tracking-tight text-zinc-900">
                    Magasinet
                  </span>
                </Link>

                <SiteNav />
              </div>
            </header>
          }
          tickerMobile={
            /* Breaking-news ticker — mobile position, between header and hero.
               Hidden on desktop (rendered at the top there instead). */
            <div className="md:hidden">
              <BreakingTicker items={tickerItems} />
            </div>
          }
          mobileNav={<MobileBottomNav />}
          footer={
        <footer className="mt-24 border-t border-zinc-800 bg-zinc-900 text-zinc-100">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <div className="mb-4 flex items-center gap-2">
                  <span className="rounded bg-indigo-600 px-1.5 py-0.5 text-sm font-black text-white">
                    AI
                  </span>
                  <span className="font-black uppercase tracking-tight text-white">
                    Magasinet
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-300">
                  Svenskt magasin om artificiell intelligens — nyheter, guider
                  och oberoende verktygsrecensioner.
                </p>
                {/* Diskreta ikoner, inga följarsiffror eller knappar. */}
                <div className="mt-4 flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/aimagasinet/"
                    target="_blank"
                    rel="me noopener"
                    aria-label="AI-Magasinet på Instagram"
                    className="text-zinc-400 transition-colors hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                      <circle cx="12" cy="12" r="4.25" />
                      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a
                    href="https://www.facebook.com/aimagasinet/"
                    target="_blank"
                    rel="me noopener"
                    aria-label="AI-Magasinet på Facebook"
                    className="text-zinc-400 transition-colors hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                </div>
              </div>

              <nav aria-label="Kategorier">
                <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                  Kategorier
                </h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/kategori/ai-nyheter" className="text-zinc-300 hover:text-white">AI-Nyheter</Link></li>
                  <li><Link href="/ai-verktyg" className="text-zinc-300 hover:text-white">AI-Verktyg</Link></li>
                  <li><Link href="/ai-guiden" className="text-zinc-300 hover:text-white">AI-Guiden</Link></li>
                  <li><Link href="/ai-konsult/" className="text-zinc-300 hover:text-white">AI-konsult</Link></li>
                </ul>
              </nav>

              <nav aria-label="Populära AI-verktyg">
                <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                  Populära verktyg
                </h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/ai-verktyg/ai-text-verktyg" className="text-zinc-300 hover:text-white">AI för text</Link></li>
                  <li><Link href="/ai-verktyg/ai-bild-verktyg" className="text-zinc-300 hover:text-white">AI för bild</Link></li>
                  <li><Link href="/ai-verktyg/ai-video" className="text-zinc-300 hover:text-white">AI för video</Link></li>
                  <li><Link href="/ai-verktyg/ai-kod-verktyg" className="text-zinc-300 hover:text-white">AI för kod</Link></li>
                  <li><Link href="/ai-verktyg/ai-ljud-och-musik" className="text-zinc-300 hover:text-white">AI för ljud & musik</Link></li>
                  <li><Link href="/ai-verktyg/ai-sakerhet" className="text-zinc-300 hover:text-white">AI för cybersäkerhet</Link></li>
                </ul>
              </nav>

              <nav aria-label="Gratis AI">
                <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                  Gratis
                </h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/ai-verktyg/gratis" className="text-zinc-300 hover:text-white">Gratis AI-verktyg</Link></li>
                  <li><Link href="/ai-verktyg/gratis/ai-bilder" className="text-zinc-300 hover:text-white">Gratis AI-bilder</Link></li>
                  <li><Link href="/ai-verktyg/gratis/ai-text" className="text-zinc-300 hover:text-white">Gratis AI-text</Link></li>
                  <li><Link href="/ai-verktyg/gratis/ai-video" className="text-zinc-300 hover:text-white">Gratis AI-video</Link></li>
                  <li><Link href="/ai-verktyg/gratis/ai-kod" className="text-zinc-300 hover:text-white">Gratis AI-kod</Link></li>
                </ul>
              </nav>

              <nav aria-label="Om oss">
                <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                  Om & Kontakt
                </h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/om-oss" className="text-zinc-300 hover:text-white">Om Oss</Link></li>
                  <li><Link href="/kontakt" className="text-zinc-300 hover:text-white">Kontakt</Link></li>
                  <li>
                    <a href="mailto:kontakt@aimagasinet.se" className="text-zinc-300 hover:text-white">
                      kontakt@aimagasinet.se
                    </a>
                  </li>
                  <li><a href="/feed.xml" className="text-zinc-300 hover:text-white">RSS-flöde</a></li>
                </ul>
              </nav>
            </div>

            <div className="mt-10 border-t border-zinc-800 pt-6">
              <p className="text-xs leading-relaxed text-zinc-400">
                <span className="font-bold text-zinc-200">Annonsörsinformation:</span>{' '}
                AI-Magasinet kan få provision när du klickar på vissa länkar på
                denna sida. Det påverkar inte vår rankning.
              </p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                © {new Date().getFullYear()} AI-Magasinet
              </p>
            </div>
          </div>
        </footer>
          }
        >
          {children}
        </ChromeFrame>

        {/* Vercel Web Analytics — cookiefri besöksmätning (sidvisningar,
            besökare, hänvisare inkl. chatgpt.com/perplexity.ai). Kräver att
            Web Analytics är aktiverat på projektet i Vercel-dashboarden;
            utan det renderas skriptet men rapporterar ingenting. */}
        <Analytics />
      </body>
    </html>
  );
}
