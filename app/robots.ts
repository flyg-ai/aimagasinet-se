import type { MetadataRoute } from 'next';

const BASE = 'https://aimagasinet.se';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Keep API routes and the admin page out of search. Do NOT disallow
        // /_next/ — that blocks Google from fetching the CSS/JS needed to
        // render the page, which breaks how Googlebot sees the page (found
        // 2026-12-17: Search Console's render test showed unstyled HTML
        // because /_next/static/*.css and *.js were blocked here).
        disallow: ['/api/', '/admin/', '/go/'],
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
