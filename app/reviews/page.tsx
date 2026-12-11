import ReviewsPageClient from './ReviewsPageClient';
import SiteReviewsSection from '@/components/sections/SiteReviewsSection';
import { getSiteReviewsForBuild } from '@/lib/siteReviews';

/**
 * Dec 11 2026: server page so every review (Firebase, incl. the imported Google reviews) is in the
 * static HTML. The page layout itself is in ReviewsPageClient.tsx; metadata stays in layout.tsx.
 */
export default async function ReviewsPage() {
  const reviews = await getSiteReviewsForBuild();
  return (
    <ReviewsPageClient
      reviews={<SiteReviewsSection showHeading={false} showAll showAllLink={false} initialReviews={reviews} />}
    />
  );
}
