import Link from 'next/link';
import { HOMEPAGE_AREA_LINKS, areaLinkLabel } from '@/lib/crawlHub';
import { areaPath } from '@/lib/areaSlugs';
import { colors } from '@/constants/colors';
import { BIRMINGHAM_HUB_PATH } from '@/lib/birminghamFocus';

const EXTRA_WEST_MIDLANDS_SLUGS = [
  'kidderminster',
  'halesowen',
  'malvern',
  'hinckley',
  'west-bromwich',
  'northfield',
];

/** Homepage internal linking — hub + popular areas (fixes orphan crawl warning). */
export default function HomeServiceAreasHub() {
  const seen = new Set<string>();
  const areaLinks: { slug: string; href: string; label: string }[] = [];
  for (const item of HOMEPAGE_AREA_LINKS.slice(0, 10)) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      areaLinks.push(item);
    }
  }
  for (const slug of EXTRA_WEST_MIDLANDS_SLUGS) {
    if (!seen.has(slug)) {
      seen.add(slug);
      areaLinks.push({ slug, href: areaPath(slug), label: areaLinkLabel(slug) });
    }
  }

  return (
    <section className="border-y border-slate-100 bg-white py-12 px-4" aria-labelledby="home-areas-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: colors.primary }}>
            West Midlands coverage
          </p>
          <h2 id="home-areas-heading" className="text-2xl md:text-3xl font-black text-slate-900 mb-3">
            Gutter Cleaning Across the West Midlands
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Select your town or city below. In the city itself, see our{' '}
            <Link href={BIRMINGHAM_HUB_PATH} className="font-bold text-emerald-700 underline underline-offset-2">
              gutter cleaning Birmingham
            </Link>{' '}
            page for every B postcode and local prices.
          </p>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {areaLinks.map(({ slug, href, label }) => (
            <li key={slug}>
              <Link
                href={href}
                className="block rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 text-center hover:border-[#19C58B] hover:bg-white hover:text-[#0f766e] transition-colors"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
