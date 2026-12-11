import LatestReviewsStrip from '@/components/sections/LatestReviewsStrip';

/**
 * Reviews strip on town and service pages, straight after the hero.
 * Dec 11 2026: shows only the newest 3 reviews and a "Show all reviews" button (to /reviews/).
 * `city` and `variant` are kept so existing pages keep compiling; the reviews are the same everywhere,
 * so the heading does not name the town.
 */
type GoogleReviewsBlockProps = {
  city?: string;
  variant?: 'homepage' | 'page';
  className?: string;
};

export default function GoogleReviewsBlock({ variant = 'page', className = '' }: GoogleReviewsBlockProps) {
  return (
    <LatestReviewsStrip
      className={className || 'bg-slate-50'}
      headingId={variant === 'homepage' ? 'google-reviews-heading' : 'page-reviews-heading'}
      heading={variant === 'homepage' ? 'What Customers Say About WOW Gutters Ltd' : 'What our customers say'}
    />
  );
}
