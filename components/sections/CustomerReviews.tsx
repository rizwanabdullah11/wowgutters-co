import SiteReviewsSection from '@/components/sections/SiteReviewsSection';
import { getSiteReviewsForBuild } from '@/lib/siteReviews';

/**
 * Server wrapper: loads the Firebase reviews once at build time so their text is in the static
 * HTML (Google reads it), then SiteReviewsSection refreshes the list in the browser.
 */
export default async function CustomerReviews({ headingId, heading }: { headingId: string; heading?: string }) {
  const initialReviews = await getSiteReviewsForBuild();
  return <SiteReviewsSection headingId={headingId} heading={heading} initialReviews={initialReviews} />;
}
