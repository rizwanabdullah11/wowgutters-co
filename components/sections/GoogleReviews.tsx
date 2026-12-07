// components/sections/GoogleReviews.tsx
// Server component: reviews are rendered into the static HTML, so Google can crawl them.
// Usage:  <GoogleReviews />   or   <GoogleReviews heading="What Solihull customers say" />
// heading={null}: cards only, no <section>/<h2> — used as the static fallback inside ElfsightReviews.
//
// No Review / AggregateRating schema on purpose (removed 28 Nov: self-serving review
// markup is not eligible for stars). Do not add it back.

import { getGoogleReviews } from "@/lib/googlePlacesReviews";

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span aria-label={`${rating} out of 5 stars`} className="text-amber-400 tracking-tight">
      {"★".repeat(full)}
      <span className="text-slate-300">{"★".repeat(5 - full)}</span>
    </span>
  );
}

export default async function GoogleReviews({
  heading = "What customers say about WOW Gutters Ltd",
  minRating = 4,
  limit = 5,
}: {
  heading?: string | null;
  minRating?: number;
  limit?: number;
}) {
  const { rating, mapsUrl, reviews } = await getGoogleReviews({ minRating, limit });

  if (reviews.length === 0) return null; // hide the section if the API fails or has no reviews

  const body = (
      <div className="max-w-6xl mx-auto">
        {heading ? (
          <h2 id="google-places-reviews-heading" className="text-2xl md:text-3xl font-bold text-slate-900 text-center">
            {heading}
          </h2>
        ) : null}

        {rating && (
          <p className="mt-2 text-center text-slate-700">
            Rated <strong>{rating.toFixed(1)}★</strong> on Google
          </p>
        )}

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col">
              <div className="flex items-center gap-3">
                {r.authorPhoto && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={r.authorPhoto}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-full"
                  />
                )}
                <div>
                  {r.authorUrl ? (
                    <a href={r.authorUrl} target="_blank" rel="nofollow noopener noreferrer" className="font-semibold text-slate-900 hover:underline">
                      {r.authorName}
                    </a>
                  ) : (
                    <span className="font-semibold text-slate-900">{r.authorName}</span>
                  )}
                  <div className="text-sm">
                    <Stars rating={r.rating} /> <span className="text-slate-500">· {r.relativeTime}</span>
                  </div>
                </div>
              </div>

              <blockquote className="mt-3 text-slate-700 text-sm leading-relaxed line-clamp-6">{r.text}</blockquote>

              {r.reviewUrl && (
                <a href={r.reviewUrl} target="_blank" rel="nofollow noopener noreferrer" className="mt-auto pt-3 text-xs text-slate-500 hover:underline">
                  View on Google
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
          <span className="text-slate-500">Reviews from Google</span>
          {mapsUrl && (
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-slate-900 text-white px-5 py-2 font-semibold hover:bg-slate-700">
              Read all reviews on Google
            </a>
          )}
        </div>
      </div>
  );

  if (!heading) return <div className="mb-8">{body}</div>;
  return (
    <section className="bg-slate-50 py-12 px-4" aria-labelledby="google-places-reviews-heading">
      {body}
    </section>
  );
}
