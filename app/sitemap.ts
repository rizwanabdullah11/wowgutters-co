import { MetadataRoute } from 'next';
import { AREA_SLUGS, areaPath, roofAreaPath, repairAreaPath, installationAreaPath } from '@/lib/areaSlugs';
import { blogPosts } from '@/constants/blogData';
import { servicesData } from '@/constants/servicesData';
import { getAllKeywordSlugs } from '@/lib/keywordPages';
// Same exclusion rules as next-sitemap / post-sitemap-sync (noindex, redirected, removed pages),
// so /sitemap.xml stays clean even if a later build step is skipped.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { isExcludedSitemapPath } = require('../scripts/sitemap-config.cjs') as { isExcludedSitemapPath: (p: string) => boolean };

export const dynamic = 'force-static';
export const revalidate = false;

/**
 * URL list only. <lastmod> is added after the build by scripts/post-sitemap-sync.mjs from each
 * page's real date (see scripts/content-freshness.cjs), so no dates are set here. No
 * changefreq/priority either: Google ignores both.
 *
 * Excluded from sitemap (still reachable via footer; noindex + robots disallow):
 * - Legal: privacy, terms, cookies
 * - Low-value: awards, talks, work portfolio
 */

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://wowgutters.co.uk';

  const withTrailingSlash = (route: string) => {
    if (!route) return `${baseUrl}/`;
    return route.endsWith('/') ? `${baseUrl}${route}` : `${baseUrl}${route}/`;
  };

  // Static pages (excluding noindex pages: audit, dashboard, navbar, home-screen, testimonials)
  const staticPages = [
    '',
    '/gutter-cleaning-birmingham',
    '/gutter-cleaning-near-me',
    '/about',
    '/citations',
    '/contact',
    '/services',
    '/reviews',
    '/blog',
    '/help',
    '/roof-cleaning-service-areas',
    '/gutter-cleaning-service-areas',
    '/gutter-repair-service-areas',
    '/gutter-guides',
    '/latest-news',
    '/the-gutter-gallery',
    '/gutter-cleaning-calculator',
    '/gutter-cleaning-prices',
    '/neighbourhood-discount',
    '/oap-discount',
    '/quote',
    '/windows-cleaning',
  ];

  // Service pages (canonical /services/* URLs)
  const servicePages = [
    '/help/unblock',
    '/help/repair',
    '/help/clean',
    '/services/hot-wash-cleaning',
    '/services/drain-cleaning',
    ...servicesData.map((s) => `/services/${s.id}`),
  ];

  const staticRoutes = staticPages.map((route) => ({ url: withTrailingSlash(route) }));
  const serviceRoutes = servicePages.map((route) => ({ url: withTrailingSlash(route) }));

  // Out-of-area doorway pages to exclude from sitemap (outside West Midlands service area)
  const EXCLUDED_DOORWAY_PAGES = [
    'gunnislake',
    'lytham-st-annes',
    'whittingham',
    'london',
    'callington',
    'wendover',
  ];

  const areaRoutes = AREA_SLUGS.filter((slug) => !EXCLUDED_DOORWAY_PAGES.includes(slug)).flatMap((slug) =>
    [areaPath(slug), roofAreaPath(slug), repairAreaPath(slug), installationAreaPath(slug)].map((route) => ({
      url: withTrailingSlash(route),
    })),
  );

  const keywordRoutes = getAllKeywordSlugs().map((slug) => ({ url: withTrailingSlash(`/${slug}`) }));
  const blogRoutes = blogPosts.map((post) => ({ url: withTrailingSlash(`/blog/${post.id}`) }));

  // De-duplicate URLs (some routes can overlap if lists change)
  const all = [
    ...staticRoutes,
    ...serviceRoutes,
    ...areaRoutes,
    ...keywordRoutes,
    ...blogRoutes,
  ];

  const seen = new Set<string>();
  return all.filter((x) => {
    if (seen.has(x.url)) return false;
    const path = x.url.replace(/^https?:\/\/[^/]+/, '') || '/';
    if (isExcludedSitemapPath(path)) return false;
    seen.add(x.url);
    return true;
  });
}
