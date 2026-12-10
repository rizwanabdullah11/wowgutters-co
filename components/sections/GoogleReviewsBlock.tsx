import CustomerReviews from '@/components/sections/CustomerReviews';

/**
 * Reviews section on town and service pages.
 * Dec 10 2026: Elfsight removed; reviews come from Firebase (components/sections/SiteReviewsSection.tsx).
 * `city` and `variant` are kept so existing pages keep compiling; the reviews are the same everywhere,
 * so the heading does not name the town.
 */
type GoogleReviewsBlockProps = {
  city?: string;
  variant?: 'homepage' | 'page';
  className?: string;
};

export default function GoogleReviewsBlock({ variant = 'page', className = '' }: GoogleReviewsBlockProps) {
  const headingId = variant === 'homepage' ? 'google-reviews-heading' : 'page-reviews-heading';
  return (
    <section className={`py-12 md:py-16 ${className || 'bg-slate-50'}`} aria-labelledby={headingId}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CustomerReviews
          headingId={headingId}
          heading={variant === 'homepage' ? 'What Customers Say About WOW Gutters Ltd' : 'What our customers say'}
        />
      </div>
    </section>
  );
}
