import Link from 'next/link';
import { pickVariant } from '@/lib/localVariants';
import { BIRMINGHAM_HUB_PATH } from '@/lib/birminghamFocus';

/**
 * One contextual link to the Birmingham hub (/gutter-cleaning-birmingham/, lib/birminghamFocus.ts) with the
 * anchor "gutter cleaning Birmingham" — see lib/birminghamFocus.ts.
 * Wording varies by place so the sentence is not identical on every area page.
 */
export default function BirminghamHubLink({ place, className = '' }: { place: string; className?: string }) {
  // Dec 16 2026: the anchor varies too, so the same exact-match link is not repeated on every town page.
  const link = (anchor: string) => (
    <Link href={BIRMINGHAM_HUB_PATH} className="font-bold text-emerald-700 underline underline-offset-2">
      {anchor}
    </Link>
  );
  const variants = [
    // Dec 8 2026: every variant now says plainly that the link is for Birmingham city, so it does
    // not read as if the reviews or the page above are about Birmingham.
    <>Also own a property in Birmingham city? See our {link('Birmingham prices')} page, with fixed prices from £100.</>,
    <>Our base is in Birmingham (B16). For homes in the city itself, see {link('our Birmingham team')}.</>,
    <>Have a second property in Birmingham? Our {link('WOW Gutters home')} page covers every B postcode, from Sutton Coldfield to Kings Norton.</>,
    <>Need a clean in Birmingham city as well? Find out about {link('our work in Birmingham')} and get a free quote.</>,
    <>Landlord with houses in Birmingham too? Our {link('Birmingham landlord and homeowner')} page lists prices for every B postcode.</>,
    <>Moving to Birmingham, or letting a flat there? Our {link('main Birmingham')} page has prices and how we work.</>,
  ];
  return (
    <section className={`px-4 py-6 bg-white ${className}`} aria-label="Gutter cleaning across Birmingham">
      <p className="max-w-3xl mx-auto text-center text-slate-700 text-base leading-relaxed">
        {pickVariant(`${place}-hub`, variants)}
      </p>
    </section>
  );
}
