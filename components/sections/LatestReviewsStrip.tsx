import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ReviewCardFromReview, Stars, WriteReviewButton } from '@/components/sections/SiteReviewsSection';
import latest from '@/constants/latestReviews.generated.json';
import type { SiteReview } from '@/lib/siteReviews';

/**
 * Dec 11 2026 (owner request): on every page, straight after the hero, the 3 newest customer
 * reviews, a "Show all reviews" button to /reviews/ and a "Write a review" button (opens the review popup).
 * The data comes from constants/latestReviews.generated.json, written at build time by
 * scripts/generate-latest-reviews.mjs, so the reviews are in the static HTML on every page,
 * including pages that are client components. No Review/AggregateRating schema (brand rule).
 */
export default function LatestReviewsStrip({
  heading = 'What our customers say',
  headingId = 'latest-reviews-heading',
  className = 'bg-slate-50',
}: {
  heading?: string;
  headingId?: string;
  className?: string;
}) {
  const reviews = latest.reviews as SiteReview[];
  if (reviews.length === 0) return null;
  const average = latest.total ? latest.ratingSum / latest.total : 0;
  return (
    <section aria-labelledby={headingId} className={`py-10 md:py-14 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">Customer reviews</p>
            <h2 id={headingId} className="mt-2 text-2xl font-black text-slate-900 md:text-3xl">
              {heading}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 ring-1 ring-amber-200">
              <Stars rating={5} />
              <span className="text-sm font-bold text-slate-800">Rated 4.9★ on Google</span>
            </span>
            {latest.total > 0 ? (
              <span className="text-sm font-semibold text-slate-600">
                {latest.total} customer reviews · {average.toFixed(1)} out of 5 average
              </span>
            ) : null}
          </div>
        </div>
        <ul className="m-0 mt-6 grid list-none gap-5 p-0 md:grid-cols-3">
          {reviews.map((r) => (
            <ReviewCardFromReview key={r.id} review={r} />
          ))}
        </ul>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/reviews/"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
          >
            Show all reviews
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <WriteReviewButton />
        </div>
      </div>
    </section>
  );
}
