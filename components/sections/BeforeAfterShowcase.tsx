import Link from 'next/link';
import { REAL_AREA_GUTTER_JOBS, type RealGutterJob } from '@/constants/realGutterJobs';

/**
 * Before & after showcase (Dec 1 2026).
 *
 * Real WOW Gutters jobs only — every photo, area and date comes from constants/realGutterJobs.ts
 * (owner-supplied, location confirmed). Each card links to the town page for that job, so the
 * section also spreads internal links to the pages we want to rank.
 *
 * No hooks, so it works inside server pages (homepage) and client pages (the gallery).
 * To add a job: add it to REAL_AREA_GUTTER_JOBS, then add its town below.
 */

type ShowcaseTown = {
  /** Key in REAL_AREA_GUTTER_JOBS */
  slug: string;
  /** Indexable page to link to for this job */
  href: string;
  /** Link text */
  linkText: string;
};

const SHOWCASE_TOWNS: ShowcaseTown[] = [
  // Dec 10 2026: newest job first; Solihull is the priority area.
  { slug: 'solihull', href: '/gutter-cleaning-solihull/', linkText: 'Gutter cleaning in Solihull' },
  { slug: 'bournville', href: '/gutter-cleaning-bournville/', linkText: 'Gutter cleaning in Bournville' },
  { slug: 'kings-heath', href: '/gutter-cleaning-kings-heath/', linkText: 'Gutter cleaning in Kings Heath' },
  { slug: 'birmingham', href: '/gutter-cleaning-birmingham/', linkText: 'Gutter cleaning in Birmingham' },
  { slug: 'walsall', href: '/gutter-cleaning-walsall/', linkText: 'Gutter cleaning in Walsall' },
  { slug: 'rubery', href: '/gutter-cleaning-rubery/', linkText: 'Gutter cleaning in Rubery & Rednal' },
  { slug: 'evesham', href: '/gutter-cleaning-evesham/', linkText: 'Gutter cleaning in Evesham' },
  // Dec 10 2026: after the homepage's first 6, so they show in the gallery (no limit) and town pages.
  { slug: 'oldbury', href: '/gutter-cleaning-oldbury/', linkText: 'Gutter cleaning in Oldbury' },
  { slug: 'kingstanding', href: '/gutter-cleaning-kingstanding/', linkText: 'Gutter cleaning in Kingstanding' },
  { slug: 'malvern', href: '/gutter-cleaning-malvern/', linkText: 'Gutter cleaning in Malvern' },
];

type ShowcaseItem = { job: RealGutterJob; town: ShowcaseTown };

function showcaseItems(limit?: number, exclude: string[] = []): ShowcaseItem[] {
  const items: ShowcaseItem[] = [];
  for (const town of SHOWCASE_TOWNS) {
    if (exclude.includes(town.slug)) continue;
    const job = REAL_AREA_GUTTER_JOBS[town.slug]?.[0];
    const hasPair = job?.photos.some((p) => p.label === 'Before') && job?.photos.some((p) => p.label === 'After');
    if (job && hasPair) items.push({ job, town });
  }
  return typeof limit === 'number' ? items.slice(0, limit) : items;
}

/** First two sentences, so cards stay short on phones. */
function shortSummary(text: string): string {
  const sentences = text.match(/[^.!?]+[.!?]*/g) ?? [text];
  return sentences.slice(0, 2).join('').trim();
}

type Props = {
  heading?: string;
  intro?: string;
  /** Max number of jobs (newest towns first). */
  limit?: number;
  /** Town slugs to leave out, e.g. the page you are on. */
  exclude?: string[];
  /** Show the "more photos in the gallery" link (hide it on the gallery itself). */
  showGalleryLink?: boolean;
  className?: string;
};

export default function BeforeAfterShowcase({
  heading = 'Before & After: Real Gutter Cleaning Jobs',
  intro = 'Unedited photos from our own jobs in Birmingham and the West Midlands, taken with our pole camera before and after each clean. Every job comes with photos like these, so you can see exactly what was in your gutters.',
  limit,
  exclude,
  showGalleryLink = true,
  className = '',
}: Props) {
  const items = showcaseItems(limit, exclude);
  if (items.length === 0) return null;

  return (
    <section
      className={`py-16 md:py-20 px-4 bg-slate-50 border-t border-slate-100 ${className}`}
      aria-labelledby="before-after-heading"
    >
      <div className="max-w-7xl mx-auto">
        <h2 id="before-after-heading" className="text-3xl md:text-4xl font-black text-slate-900 mb-3 text-center">
          {heading}
        </h2>
        <p className="text-slate-600 text-base md:text-lg text-center max-w-3xl mx-auto mb-10">{intro}</p>

        <div className="grid gap-8 md:grid-cols-2">
          {items.map(({ job, town }) => {
            const before = job.photos.find((p) => p.label === 'Before')!;
            const after = job.photos.find((p) => p.label === 'After')!;
            return (
              <article key={job.id} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col">
                <div className="grid grid-cols-2 gap-1">
                  {[before, after].map((photo) => (
                    <figure key={photo.src} className="relative m-0">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={800}
                        height={600}
                        className="w-full aspect-[4/3] object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption
                        className={`absolute top-2 left-2 rounded-full px-3 py-1 text-xs font-bold text-white ${
                          photo.label === 'After' ? 'bg-emerald-600' : 'bg-red-600'
                        }`}
                      >
                        {photo.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-black text-slate-900 mb-1">{job.title}</h3>
                  {(job.area || job.date) && (
                    <p className="text-sm font-semibold text-emerald-700 mb-2">
                      {[job.area, job.date].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{shortSummary(job.summary)}</p>
                  <p className="mt-auto text-sm font-semibold flex flex-wrap gap-x-5 gap-y-2">
                    <Link href={town.href} className="text-emerald-700 underline underline-offset-2">
                      {town.linkText}
                    </Link>
                    <Link href="/gutter-cleaning-prices/" className="text-slate-700 underline underline-offset-2">
                      Prices from £100
                    </Link>
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-slate-700 text-base leading-relaxed text-center max-w-3xl mx-auto mt-10">
          We clear gutters from the ground with a high-reach vacuum — no ladders against your walls — and check every run
          with a camera. Read how it works on our{' '}
          <Link href="/services/gutter-cleaning/" className="font-bold text-emerald-700 underline underline-offset-2">
            gutter cleaning service
          </Link>{' '}
          page, compare{' '}
          <Link href="/gutter-cleaning-prices/" className="font-bold text-emerald-700 underline underline-offset-2">
            gutter cleaning prices
          </Link>
          {showGalleryLink ? (
            <>
              , see more photos in{' '}
              <Link href="/the-gutter-gallery/" className="font-bold text-emerald-700 underline underline-offset-2">
                our gutter gallery
              </Link>
            </>
          ) : null}{' '}
          or{' '}
          <Link href="/quote/" className="font-bold text-emerald-700 underline underline-offset-2">
            get a free quote
          </Link>
          . Fully insured, same-day booking where available.
        </p>
      </div>
    </section>
  );
}
