import Link from 'next/link';
import { pickVariant } from '@/lib/localVariants';
import { BIRMINGHAM_HUB_ANCHOR, BIRMINGHAM_HUB_PATH } from '@/lib/birminghamFocus';

/**
 * One contextual link to the Birmingham hub (the homepage since Dec 1 2026, Option A) with the
 * anchor "gutter cleaning Birmingham" — see lib/birminghamFocus.ts.
 * Wording varies by place so the sentence is not identical on every area page.
 */
export default function BirminghamHubLink({ place, className = '' }: { place: string; className?: string }) {
  const link = (
    <Link href={BIRMINGHAM_HUB_PATH} className="font-bold text-emerald-700 underline underline-offset-2">
      {BIRMINGHAM_HUB_ANCHOR}
    </Link>
  );
  const variants = [
    <>Also need a clean in the city itself? See our {link} service, with fixed prices from £100.</>,
    <>We are based in Birmingham (B16) — read how our {link} service works, from booking to your before &amp; after photos.</>,
    <>Looking further afield? Our {link} service covers the whole city, from Sutton Coldfield to Kings Norton.</>,
    <>Need a clean elsewhere in the city? Find out about our {link} service and get a free quote.</>,
    <>Comparing quotes? Our {link} page explains prices, what is included and how we work.</>,
    <>Booking for more than one property? Our {link} service covers landlords, flats and family homes.</>,
  ];
  return (
    <section className={`px-4 py-6 bg-white ${className}`} aria-label="Gutter cleaning across Birmingham">
      <p className="max-w-3xl mx-auto text-center text-slate-700 text-base leading-relaxed">
        {pickVariant(`${place}-hub`, variants)}
      </p>
    </section>
  );
}
