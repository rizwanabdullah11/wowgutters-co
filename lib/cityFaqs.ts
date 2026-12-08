/**
 * Standard 7 FAQs for primary city landing pages — matches Birmingham pattern.
 * UI copy (page) and schema copy stay aligned on questions; answers differ slightly in length.
 */

import { withLocalBoostFaqs } from '@/lib/localBoostContent';

export const PRIMARY_CITY_SLUGS = [
  'birmingham',
  'wolverhampton',
  'solihull',
  'walsall',
  'coventry',
  'dudley',
  'sandwell',
  'worcester',
  'bromsgrove',
  'redditch',
  'kidderminster',
  'malvern',
  'evesham',
  'westmidlands',
  'derby',
] as const;

export type PrimaryCitySlug = (typeof PRIMARY_CITY_SLUGS)[number];

export type CityFaqItem = {
  question: string;
  answer: string;
  icon: string;
};

type FaqPair = { schema: string; page: string };

const FAQ_ICONS = ['💳', '🗓️', '🪜', '🚰', '📷', '📍', '✓'] as const;

/** Richer coverage answers for schema + on-page FAQs (primary cities only). */
const CITY_COVERAGE: Partial<Record<string, FaqPair>> = {
  birmingham: {
    schema:
      'All Birmingham postcodes B1 to B76 including Moseley (B13), Harborne (B17), Edgbaston (B15-B16), Kings Heath (B14), Erdington (B23), Sutton Coldfield (B73-B74), Selly Oak (B29), Northfield (B31), Acocks Green (B27), Hall Green (B28) and Great Barr (B43).',
    page: 'We cover all Birmingham postcodes B1 to B76 including Moseley (B13), Harborne (B17), Edgbaston (B15-B16), Kings Heath (B14), Erdington (B23), Sutton Coldfield (B73-B74), Selly Oak (B29), Northfield (B31), Acocks Green (B27), Hall Green (B28), Great Barr (B43) and all surrounding areas. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  wolverhampton: {
    schema:
      'All Wolverhampton postcodes including Penn (WV4), Tettenhall (WV6), Compton (WV3), Wednesfield (WV11), Bilston (WV14), Willenhall (WV12), Fordhouses (WV10) and all surrounding areas.',
    page: 'We cover all Wolverhampton postcodes including Penn, Tettenhall, Compton, Wednesfield, Bilston, Willenhall, Fordhouses and all WV1–WV14 areas. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  solihull: {
    schema:
      'All Solihull postcodes B90–B94 including Knowle, Dorridge, Shirley, Olton, Bentley Heath, Cheswick Green, Balsall Common, Marston Green and Hampton-in-Arden.',
    page: 'We cover all Solihull postcodes B90–B94 including Knowle, Dorridge, Shirley, Olton, Bentley Heath, Cheswick Green, Balsall Common, Marston Green and Hampton-in-Arden. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  walsall: {
    schema:
      'All Walsall postcodes WS1–WS10 including Aldridge, Bloxwich, Brownhills, Pelsall, Streetly, Rushall, Shelfield and Willenhall border areas.',
    page: 'We cover all Walsall postcodes WS1–WS10 including Aldridge, Bloxwich, Brownhills, Pelsall, Streetly, Rushall, Shelfield and surrounding areas. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  coventry: {
    schema:
      'All Coventry postcodes CV1–CV6 including Earlsdon, Allesley, Tile Hill, Canley, Finham, Radford, Foleshill, Bell Green, Holbrooks and Binley.',
    page: 'We cover all Coventry postcodes CV1–CV6 including Earlsdon, Allesley, Tile Hill, Canley, Finham, Radford, Foleshill, Bell Green, Holbrooks and Binley. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  dudley: {
    schema:
      'All Dudley borough postcodes including Dudley town, Kingswinford, Sedgley, Netherton, Brierley Hill, Stourbridge border and Gornal.',
    page: 'We cover Dudley town, Kingswinford, Sedgley, Netherton, Brierley Hill, Gornal and all surrounding DY1–DY3 postcodes. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  sandwell: {
    schema:
      'All Sandwell postcodes including West Bromwich, Smethwick, Oldbury, Tipton, Wednesbury, Rowley Regis and Great Bridge.',
    page: 'We cover West Bromwich, Smethwick, Oldbury, Tipton, Wednesbury, Rowley Regis, Great Bridge and all Sandwell postcodes. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  worcester: {
    schema:
      'All Worcester postcodes WR1–WR5 including St Johns, Barbourne, Rainbow Hill, Warndon, St Peters and surrounding villages.',
    page: 'We cover Worcester city and WR1–WR5 including St Johns, Barbourne, Rainbow Hill, Warndon and St Peters. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  bromsgrove: {
    schema:
      'All Bromsgrove postcodes B60–B61 including Aston Fields, Catshill, Fairfield, Stoke Prior and surrounding Worcestershire villages.',
    page: 'We cover Bromsgrove town, Aston Fields, Catshill, Fairfield, Stoke Prior and all B60–B61 postcodes. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  redditch: {
    schema:
      'All Redditch postcodes B97–B98 including Church Hill, Matchborough, Winyates, Webheath, Astwood Bank and Studley border.',
    page: 'We cover Church Hill, Matchborough, Winyates, Webheath, Astwood Bank, Studley border and all B97–B98 postcodes. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  kidderminster: {
    schema:
      'All Kidderminster postcodes DY10–DY11 including Habberley, Foley Park, Franche, Blakedown, Wolverley and Stourport-on-Severn.',
    page: 'We cover Kidderminster town, Habberley, Foley Park, Franche, Blakedown, Wolverley, Stourport-on-Severn and all DY10–DY11 postcodes. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  malvern: {
    schema:
      'All Malvern postcodes WR13–WR14 including Great Malvern, Malvern Link, Barnards Green, West Malvern and Colwall border.',
    page: 'We cover Great Malvern, Malvern Link, Barnards Green, West Malvern, Colwall border and all WR13–WR14 postcodes. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  evesham: {
    schema:
      'All Evesham postcodes WR10–WR11 including Bengeworth, Hampton, Greenhill, Wickhamford and surrounding Vale of Evesham villages.',
    page: 'We cover Evesham town, Bengeworth, Hampton, Greenhill, Wickhamford and all WR10–WR11 postcodes. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  westmidlands: {
    schema:
      'Birmingham, Wolverhampton, Coventry, Walsall, Dudley, Sandwell, Solihull, Sutton Coldfield, Redditch, Bromsgrove, Worcester, Kidderminster and surrounding towns.',
    page: 'We cover Birmingham, Wolverhampton, Coventry, Walsall, Dudley, Sandwell, Solihull, Sutton Coldfield, Redditch, Bromsgrove, Worcester, Kidderminster, Tamworth, Stourbridge and the wider West Midlands. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
  derby: {
    schema:
      'All Derby postcodes DE1–DE24 including Derby city centre, Allestree, Mickleover, Littleover, Chellaston, Oakwood, Spondon, Chaddesden, Mackworth and Sinfin.',
    page: 'We cover all Derby postcodes DE1–DE24 including Derby city centre, Allestree, Mickleover, Littleover, Chellaston, Oakwood, Spondon, Chaddesden, Mackworth, Sinfin and all surrounding areas. Not sure? Call 07421 433910 and we will confirm in 30 seconds.',
  },
};

type FaqKey = 'price' | 'freq' | 'ladder' | 'downpipe' | 'photos' | 'insured';

/**
 * Dec 2026: the standard answers below (and their localiseFaqs() rewrites, which have only 3–4
 * wordings each) read the same on many town pages. These towns had the most text shared with
 * other pages, so they get their own wording. Facts only: official prices, method, photos,
 * insurance and the areas listed on each page. Used for the visible FAQs and the FAQ schema.
 */
const CITY_FAQ_ANSWERS: Partial<Record<string, Partial<Record<FaqKey, string>>>> = {
  wolverhampton: {
    price:
      'A 2-bed home in Wolverhampton costs £100 and a 3-bed costs £110. Larger detached houses, such as many in Tettenhall and Compton, go on our Premium Service from £200, and commercial units get a custom quote. No VAT is added and the price is agreed before we start.',
    freq:
      'Book one clean after the leaves fall, usually in November. Tree-lined streets in Penn, Tettenhall and Compton often need a second visit in spring, while newer estates in Wednesfield and Bushbury are usually fine with one a year.',
    ladder:
      'No. The vacuum works from your drive or the pavement on poles that reach up to four storeys. That helps on Victorian terraces in Bilston and Wednesfield, where side access for a ladder can be tight.',
    downpipe:
      'Yes. Once the gutters are clear we run water through every downpipe. Older cast iron downpipes tend to block at the bends; if one is blocked, we clear it on the same visit at no extra cost.',
    photos:
      'Yes. Our pole camera shows the inside of each gutter run before and after, and we send you the photos, so landlords with Wolverhampton rentals can check the result without visiting.',
    insured:
      'Yes. WOW Gutters Ltd is fully insured for homes, flats and commercial buildings across WV1–WV14. Ask and we will send the details before your booking.',
  },
  bromsgrove: {
    price:
      'A 2-bed home in Bromsgrove costs £100 and a 3-bed costs £110. Bigger houses, extensions and long gutter runs go on the Premium Service from £200. The price covers the gutters, every downpipe and the photos, with no VAT added.',
    freq:
      'Homes near the Lickey Hills and in the wooded parts of Barnt Green and Blackwell collect leaves and twigs quickly, so twice a year (late autumn and spring) suits them. On the newer estates around Stoke Heath, once a year is normally enough.',
    ladder:
      'No. We clean from the ground with a high-reach vacuum, so nothing leans on your gutters or fascias. That includes sloping sites on the hillside roads near Lickey, where a ladder is hard to stand safely.',
    downpipe:
      'Yes. Every downpipe is flushed after the clean. If one is blocked with leaves or silt, we clear it on the same visit at no extra charge.',
    photos:
      'Yes. You get before and after photos from our pole camera, taken inside the gutter, so you can see the result from the ground.',
    insured:
      'Yes. We are fully insured on every job across B60 and B61, and can send the details to you or your letting agent before the visit.',
  },
  coventry: {
    price:
      'Gutter cleaning in Coventry costs £100 for a 2-bed home and £110 for a 3-bed. Large detached houses in Finham and Styvechale go on our Premium Service from £200, and shops and offices get a custom quote. No VAT added, and the price is fixed before we start.',
    freq:
      'Most Coventry homes need one clean a year, in late autumn. Many 1950s–1980s semis in Radford and Foleshill have uPVC gutters where moss takes hold, so if you can see green at the gutter edge, book sooner.',
    ladder:
      'No. Our vacuum poles reach up to four storeys from the ground, so we can clean three-storey townhouses and shared houses near the University of Warwick without putting ladders on the walls.',
    downpipe:
      'Yes. We flush every downpipe once the gutters are empty. Moss washed out of uPVC gutters often ends up in the downpipe; we clear any blockage at no extra cost.',
    photos:
      'Yes. We photograph inside the gutters before and after with a pole camera and send you the images, which helps landlords who cannot be there on the day.',
    insured:
      'Yes. WOW Gutters Ltd is fully insured for every job in CV1–CV6, including shared houses and commercial buildings.',
  },
};

/** Position of each standard question in the lists below (index 5 = coverage, already per town). */
const FAQ_KEYS: (FaqKey | null)[] = ['price', 'freq', 'ladder', 'downpipe', 'photos', null, 'insured'];

function cityAnswer(slug: string, index: number, fallback: string): string {
  const key = FAQ_KEYS[index];
  return (key && CITY_FAQ_ANSWERS[slug]?.[key]) || fallback;
}

function defaultCoverage(
  city: string,
  postcodes: string[],
  nearbyAreas: string[],
  forPage: boolean,
): string {
  const pc = postcodes.length
    ? ` including ${postcodes.slice(0, 8).join(', ')}${postcodes.length > 8 ? ' and more' : ''}`
    : '';
  const areas = nearbyAreas.length
    ? ` and surrounding areas such as ${nearbyAreas.slice(0, 6).join(', ')}`
    : '';
  const base = `We cover all ${city} postcodes${pc}${areas}.`;
  return forPage ? `${base} Not sure? Call 07421 433910 and we will confirm in 30 seconds.` : base.replace(/^We cover/, 'All');
}

function coverageAnswer(
  city: string,
  slug: string,
  postcodes: string[],
  nearbyAreas: string[],
  forPage: boolean,
): string {
  const custom = CITY_COVERAGE[slug];
  if (custom) return forPage ? custom.page : custom.schema;
  return defaultCoverage(city, postcodes, nearbyAreas, forPage);
}

export type BuildCityFaqsInput = {
  city: string;
  slug: string;
  priceFrom: number;
  priceTo: number;
  postcodes?: string[];
  nearbyAreas?: string[];
};

export function buildCitySchemaFaqs({
  city,
  slug,
  priceFrom,
  priceTo,
  postcodes = [],
  nearbyAreas = [],
}: BuildCityFaqsInput): Array<{ question: string; answer: string }> {
  const semiLow = priceFrom + 10;
  const semiHigh = Math.min(priceFrom + 30, priceTo);
  const detachedLow = priceFrom + 30;

  const standard = [
    {
      question: `How much does gutter cleaning cost in ${city}?`,
      answer: `Prices are fixed: £100 for a 2-bed home, £110 for a 3-bed home, and our Premium Service starts from £200. Fixed quote before work starts.`,
    },
    {
      question: `How often should I have my gutters cleaned in ${city}?`,
      answer:
        'Once or twice a year. Late autumn (October–November) is most critical. Spring clean in April or May for properties with significant tree coverage.',
    },
    {
      question: 'Do you use ladders when cleaning gutters?',
      answer:
        'No. Ground-level vacuum system only. No ladders against your property. Reaches up to 4 storeys.',
    },
    {
      question: 'Do you clear downpipes as well as gutters?',
      answer:
        'Yes. Downpipe clearing included as standard. We flush and test every downpipe. Blocked downpipes cleared at no extra charge.',
    },
    {
      question: 'Do you provide before and after photos?',
      answer: 'Yes. Before and after photos on every single job. Images sent directly to you.',
    },
    {
      question: `What areas of ${city} do you cover?`,
      answer: coverageAnswer(city, slug, postcodes, nearbyAreas, false),
    },
    {
      question: 'Are you insured?',
      answer: 'Yes. Fully insured with comprehensive public liability insurance on every job.',
    },
  ];
  return withLocalBoostFaqs(
    slug,
    standard.map((f, i) => ({ ...f, answer: cityAnswer(slug, i, f.answer) })),
  );
}

export function buildCityPageFaqs(input: BuildCityFaqsInput): CityFaqItem[] {
  const { city, priceFrom, priceTo } = input;
  const semiLow = priceFrom + 10;
  const semiHigh = Math.min(priceFrom + 30, priceTo);
  const detachedLow = priceFrom + 30;

  const pairs: Array<{ question: string; schema: string; page: string }> = [
    {
      question: `How much does gutter cleaning cost in ${city}?`,
      schema: `Prices are fixed: £100 for a 2-bed home, £110 for a 3-bed home, and our Premium Service starts from £200. Fixed quote before work starts.`,
      page: `Our gutter cleaning prices in ${city} are fixed: £100 for a 2-bed home, £110 for a 3-bed home, and our Premium Service starts from £200. Commercial properties are quoted individually. We provide a fixed quote before any work starts.`,
    },
    {
      question: `How often should I have my gutters cleaned in ${city}?`,
      schema:
        'Once or twice a year. Late autumn (October–November) is most critical. Spring clean in April or May for properties with significant tree coverage.',
      page: `Most ${city} homes need their gutters cleaned once or twice a year — late autumn (October–November) being the most critical time, with a spring clean in April or May for properties with significant tree coverage.`,
    },
    {
      question: 'Do you use ladders when cleaning gutters?',
      schema:
        'No. Ground-level vacuum system only. No ladders against your property. Reaches up to 4 storeys.',
      page: 'We use a ground-level vacuum system — no ladders placed against your property, so there is no risk of fascia damage and no mess on your walls.',
    },
    {
      question: 'Do you clear downpipes as well as gutters?',
      schema:
        'Yes. Downpipe clearing included as standard. We flush and test every downpipe. Blocked downpipes cleared at no extra charge.',
      page: 'Yes. Downpipe clearing is included — we flush and test every downpipe as standard. If a downpipe is blocked, we clear it as part of the standard service at no extra charge.',
    },
    {
      question: 'Do you provide before and after photos?',
      schema: 'Yes. Before and after photos on every single job. Images sent directly to you.',
      page: 'Yes — before & after photos on every job. We send the images directly to you so you have visual proof of every clean.',
    },
    {
      question: `What areas of ${city} do you cover?`,
      schema: coverageAnswer(city, input.slug, input.postcodes ?? [], input.nearbyAreas ?? [], false),
      page: coverageAnswer(city, input.slug, input.postcodes ?? [], input.nearbyAreas ?? [], true),
    },
    {
      question: 'Are you insured?',
      schema: 'Yes. Fully insured with comprehensive public liability insurance on every job.',
      page: 'Yes — we are fully insured for your peace of mind.',
    },
  ];

  return withLocalBoostFaqs(
    input.slug,
    pairs.map((p, i) => ({
      question: p.question,
      answer: cityAnswer(input.slug, i, p.page),
      icon: FAQ_ICONS[i] ?? '✓',
    })),
    { icon: '📍' },
  );
}

export function isPrimaryCitySlug(slug: string): slug is PrimaryCitySlug {
  return (PRIMARY_CITY_SLUGS as readonly string[]).includes(slug);
}
