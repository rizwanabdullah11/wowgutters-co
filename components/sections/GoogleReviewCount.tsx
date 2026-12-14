'use client';

import { useEffect, useRef, useState } from 'react';
import latest from '@/constants/latestReviews.generated.json';
import { fetchGoogleReviewCount } from '@/lib/siteReviews';

/**
 * Dec 14 2026 (owner request): " · 159 reviews" after "Rated 4.9★ on Google".
 * The HTML holds the number from the last build; the browser then asks Firebase for the current
 * one, so it goes up without a rebuild. Never type the number in by hand.
 */
export default function GoogleReviewCount() {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState<number>(latest.googleTotal);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    let cancelled = false;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      fetchGoogleReviewCount().then((n) => {
        if (!cancelled && n) setCount(n);
      });
    });
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  return <span ref={ref}>{count > 0 ? <> <span className="whitespace-nowrap">· {count} reviews</span></> : null}</span>;
}
