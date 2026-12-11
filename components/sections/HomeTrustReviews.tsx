import LatestReviewsStrip from '@/components/sections/LatestReviewsStrip';

/**
 * Homepage reviews, directly after the hero.
 * Dec 11 2026: newest 3 reviews and a "Show all reviews" button (to /reviews/).
 * The heading text is checked by scripts/assert-js-seo.mjs.
 */
export default function HomeTrustReviews() {
  return <LatestReviewsStrip headingId="home-reviews-heading" heading="What Customers Say About WOW Gutters Ltd" />;
}
