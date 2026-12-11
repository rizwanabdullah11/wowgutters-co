/** Featured Google reviews — visible in static HTML and JSON-LD (keep text aligned with live GBP). */

export type FeaturedGoogleReview = {
  id: string;
  authorName: string;
  /** ISO 8601 date */
  datePublished: string;
  rating: number;
  reviewBody: string;
  location?: string;
};

/**
 * Shown in the "What our customers say" + panel (components/sections/CustomerReviewsToggle.tsx).
 * ONLY real reviews copied word for word from the Google Business Profile. Format:
 *   {
 *     id: 'review-1',
 *     authorName: 'First name + initial, as shown on Google',
 *     datePublished: '2026-11-20',
 *     rating: 5,
 *     location: 'Harborne', // optional, only if the review or job confirms it
 *     reviewBody: 'Exact review text from Google.',
 *   },
 */
export const FEATURED_GOOGLE_REVIEWS: FeaturedGoogleReview[] = [];


export function featuredReviewsAggregateRating() {
  return {
    '@type': 'AggregateRating' as const,
    ratingValue: '4.9',
    reviewCount: '100',
    bestRating: '5',
    worstRating: '1',
  };
}
