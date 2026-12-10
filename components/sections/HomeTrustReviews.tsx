import ElfsightReviews from '@/components/sections/ElfsightReviews';
import GoogleReviews from '@/components/sections/GoogleReviews';
import CustomerReviewsToggle from '@/components/sections/CustomerReviewsToggle';

/**
 * Homepage reviews, directly after the price strip — the live Google reviews only.
 * The heading is visually hidden (screen readers + build check assert-js-seo need it).
 */
export default function HomeTrustReviews() {
  return (
    <section aria-labelledby="home-reviews-heading" className="py-10 md:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ElfsightReviews showSummary={false} fallback={<GoogleReviews heading={null} />} />
        {/* Dec 9 2026: visible heading with a + button that opens the static reviews (in the HTML for Google). */}
        <CustomerReviewsToggle headingId="home-reviews-heading" heading="What Customers Say About WOW Gutters Ltd" />
      </div>
    </section>
  );
}
