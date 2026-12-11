import SiteReviewsSection from '@/components/sections/SiteReviewsSection';
import { getSiteReviewsForBuild } from '@/lib/siteReviews';

/**
 * Server wrapper: loads the Firebase reviews once at build time so their text is in the static
 * HTML (Google reads it), then SiteReviewsSection refreshes the list in the browser.
 */
export default async function CustomerReviews({ headingId, heading }: { headingId: string; heading?: string }) {
  // Only the cards the section can show inline (one row + "View more"); /reviews/ has the full list.
  const all = await getSiteReviewsForBuild();
  const initialReviews = all.slice(0, 6);
  const summary = { total: all.length, ratingSum: all.reduce((s, r) => s + r.rating, 0) };
  return <SiteReviewsSection headingId={headingId} heading={heading} initialReviews={initialReviews} summary={summary} />;
}
