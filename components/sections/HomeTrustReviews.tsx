import CustomerReviews from '@/components/sections/CustomerReviews';

/**
 * Homepage reviews, directly after the price strip.
 * Dec 10 2026: Elfsight removed; reviews come from Firebase (components/sections/SiteReviewsSection.tsx).
 * The heading text is checked by scripts/assert-js-seo.mjs.
 */
export default function HomeTrustReviews() {
  return (
    <section aria-labelledby="home-reviews-heading" className="py-12 md:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CustomerReviews headingId="home-reviews-heading" heading="What Customers Say About WOW Gutters Ltd" />
      </div>
    </section>
  );
}
