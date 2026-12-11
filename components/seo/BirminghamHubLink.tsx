import Link from 'next/link';
import { pickVariant } from '@/lib/localVariants';
import { BIRMINGHAM_HUB_ANCHOR, BIRMINGHAM_HUB_PATH } from '@/lib/birminghamFocus';

/**
 * One contextual link to the Birmingham hub (/gutter-cleaning-birmingham/, lib/birminghamFocus.ts) with the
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
    // Dec 8 2026: every variant now says plainly that the link is for Birmingham city, so it does
    // not read as if the reviews or the page above are about Birmingham.
    <>Also own a property in Birmingham city? See our {link} page, with fixed prices from £100.</>,
    <>Our base is in Birmingham (B16). For homes in the city itself, see our {link} page.</>,
    <>Have a second property in Birmingham? Our {link} page covers every B postcode, from Sutton Coldfield to Kings Norton.</>,
    <>Need a clean in Birmingham city as well? Find out about our {link} service and get a free quote.</>,
    <>Landlord with houses in Birmingham too? Our {link} page lists prices for every B postcode.</>,
    <>Moving to Birmingham, or letting a flat there? Our {link} page has prices and how we work.</>,
  ];
  return (
    <section className={`px-4 py-6 bg-white ${className}`} aria-label="Gutter cleaning across Birmingham">
      <p className="max-w-3xl mx-auto text-center text-slate-700 text-base leading-relaxed">
        {pickVariant(`${place}-hub`, variants)}
      </p>
    </section>
  );
}
