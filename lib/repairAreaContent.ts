import type { CityGutterLandingData, CityPropertyRow } from '@/constants/cityGutterLandingData';
import { CITY_GUTTER_LANDINGS } from '@/constants/cityGutterLandingData';
import { getDedicatedRepairLanding } from '@/constants/repairAreaLandings';
import type { SuburbPageData } from '@/components/areas/SuburbGutterCleaningPage';
import type { CityData } from '@/lib/cities';
import { getSuburbPageForSlug } from '@/lib/suburbPageData';
import { getAreaData } from '@/lib/getAreaData';
import { areaPath, repairAreaPath } from '@/lib/areaSlugs';
import { repairPriceFrom, repairPriceTo } from '@/lib/areaServiceMeta';

function repairHeroPills(): string[] {
  return [
    'Full water flow testing on every repair',
    'Leaking joints fixed, flow tested',
    'Same-day repairs where available',
  ];
}

function transformRepairPrices(text: string): string {
  // Gutter-cleaning prices in shared copy become the repair starting price (from £30).
  // Ranges are not shown for repairs — only the official starting price.
  return text.replace(/(from\s+)?£(\d+)(?:\s*[–-]\s*£(\d+))?/gi, (match, _from, a) => {
    const low = parseInt(a, 10);
    if (Number.isNaN(low) || low >= 120) return match;
    return `from £${repairPriceFrom(low)}`;
  });
}

/** Returns `replacement` with a capital first letter when `original` started with one. */
function keepCase(original: string, replacement: string): string {
  const first = original.charAt(0);
  return first !== first.toLowerCase()
    ? replacement.charAt(0).toUpperCase() + replacement.slice(1)
    : replacement;
}

/** Convert gutter-focused copy to repair copy for area landing pages. */
export function transformTextToRepair(text: string): string {
  return transformRepairPrices(
    text
      .replace(/\bGutter Cleaning\b/g, 'Gutter Repairs')
      .replace(/\bgutter cleaning\b/g, 'gutter repairs')
      .replace(/\bGutter cleaning\b/g, 'Gutter repairs')
      .replace(/vacuum system\b/gi, 'repair service')
      .replace(/ground-level vacuum\b/gi, 'full repair service from ground level')
      .replace(/ground-level vacuum system\b/gi, 'full repair service from ground level')
      // Dec 1 2026: keep the capital letter of the word being swapped ("Cleared from the
      // ground" was becoming "repaired from the ground" at the start of sentences).
      .replace(/vacuum\b/gi, (m) => keepCase(m, 'repair'))
      .replace(/cleaning\b/gi, (m) => keepCase(m, 'repairs'))
      .replace(/clean\b/gi, (m) => keepCase(m, 'repair'))
      .replace(/cleared\b/gi, (m) => keepCase(m, 'repaired'))
      .replace(/clears\b/gi, (m) => keepCase(m, 'repairs'))
      .replace(/clear\b/gi, (m) => keepCase(m, 'repair'))
      .replace(/downpipe flushing\b/gi, 'downpipe repair')
      .replace(/downpipe clearance\b/gi, 'downpipe repair')
      .replace(/1-year service guarantee\b/gi, 'full water flow testing')
      .replace(/1-year guarantee\b/gi, 'full water flow testing')
      .replace(/we return free if your gutters block within 12 months\b/gi, 'repairs undergo full water flow testing')
      .replace(/no ladders placed against your property\b/gi, 'no ladders used during repair work')
      .replace(/Reaches up to 4 storeys\b/gi, 'Repairs on gutters up to 4 storeys'),
  );
}

function transformFaqToRepair(faq: { question: string; answer: string }): { question: string; answer: string } {
  return {
    question: transformTextToRepair(faq.question),
    answer: transformTextToRepair(faq.answer),
  };
}

/**
 * Dec 1 2026: repair FAQs are written for repairs. The old version word-swapped the cleaning FAQs,
 * which produced wrong prices ("conservatory gutters ... from £30" — conservatory work is £50) and
 * cleaning-only answers (tree/leaf questions) on repair pages.
 */
function repairFaqsForArea(city: string): { question: string; answer: string }[] {
  return [
    {
      question: `What gutter repair services do you offer in ${city}?`,
      answer: `We repair leaking joints, sagging gutter runs, cracked sections, loose brackets, damaged downpipes and poor fall. Every repair is water flow tested before we leave.`,
    },
    {
      question: `How much does gutter repair cost in ${city}?`,
      answer: `Gutter repairs start from £30, for example resealing a leaking joint. Larger jobs such as replacing a section cost more. We give you a fixed price before any work starts.`,
    },
    {
      question: `Do you test your gutter repair work in ${city}?`,
      answer: `Yes. Every repair is flow tested before we leave to make sure the joints are watertight and rainwater runs freely to the downpipe.`,
    },
    {
      question: `Will I see what was repaired?`,
      answer: `Yes. You get before & after photos of every repair, so you can see the problem and the finished work.`,
    },
    {
      question: `When is it better to replace a gutter than repair it in ${city}?`,
      answer: `If a run has several failing joints, cracked sections or has pulled away from the fascia, new uPVC guttering can cost less over time than repeated repairs. We tell you honestly which makes sense, and gutter installation starts from £300.`,
    },
    {
      question: `Are you insured for gutter repairs in ${city}?`,
      answer: `Yes. WOW Gutters Ltd is fully insured on every job. Call 07421 433910 or request a free quote online.`,
    },
  ];
}

/**
 * Sentences written for gutter CLEANING (vacuum, leaves, moss, prices…) read wrongly once the
 * words are swapped ("our four-storey repair earns its keep", "autumn leaf repairs"). Repair pages
 * drop those sentences instead of swapping words. Prices are left to the page's price section.
 */
const CLEANING_ONLY_RE =
  /£|\b(vacuum\w*|conkers?|acorns?|leaf|leaves|moss|silt|sludge|debris|autumn|clear\w*|clean\w*|flush\w*|unblock\w*)\b/i;

const REPAIR_ROW_FALLBACK =
  'Joints, brackets and sections checked and repaired, with before & after photos of the work.';

function repairSentences(text: string | undefined, fallback = ''): string {
  if (!text) return fallback;
  const sentences = text.match(/[^.!?]+[.!?]*/g) ?? [];
  const kept = sentences
    .map((x) => x.trim())
    .filter((x) => x && !CLEANING_ONLY_RE.test(x) && x.split(/\s+/).length >= 12);
  return kept.length ? transformTextToRepair(kept.join(' ')) : fallback;
}

export function transformCityGutterToRepair(data: CityGutterLandingData): CityGutterLandingData {
  const priceFrom = repairPriceFrom(50);
  const priceTo = repairPriceTo(data.priceTo ?? 140);

  return {
    ...data,
    titleTag: transformTextToRepair(data.titleTag),
    metaDescription: transformTextToRepair(data.metaDescription),
    h1: transformTextToRepair(data.h1),
    heroIntro: repairSentences(
      data.heroIntro,
      `We fix leaking joints, sagging runs and broken brackets on ${data.city} homes, and water test every repair before we leave.`,
    ),
    whyTitle: transformTextToRepair(data.whyTitle),
    whyBody: (() => {
      const body = data.whyBody.map((p) => repairSentences(p)).filter((p) => p.split(/\s+/).length >= 12); // drop short leftovers
      return body.length ? body : repairGeneratedWhyBody(data.city);
    })(),
    localSpotlight: repairSentences(data.localSpotlight) || undefined,
    spotlightTitle: `Gutter repairs around ${data.city}`,
    standardsTitle: `How we repair gutters in ${data.city}`,
    whatsappIntro: `In ${data.city}? Send us a WhatsApp photo of the leaking or sagging gutter and we will reply with a price and the next free date.`,
    faqIntro: `What ${data.city} customers usually ask before booking a gutter repair.`,
    guarantees: [
      'Full water flow testing and full public liability insurance',
      'Leaking joints, sagging runs and cracked sections all fixed',
      'Water flow test after every repair to confirm proper drainage',
      'Honest advice if replacement is more cost-effective than repair',
      'Before & after photos provided on every repair job',
      'Fully insured — comprehensive public liability cover on every visit',
    ],
    propertyTypesTitle: transformTextToRepair(data.propertyTypesTitle),
    propertyTypes: data.propertyTypes.map((row) => ({
      label: transformTextToRepair(row.label),
      detail: repairSentences(row.detail, REPAIR_ROW_FALLBACK),
    })),
    areasTitle: data.areasTitle,
    areasInline: data.areasInline,
    faqsTitle: `FAQs — Gutter Repairs ${data.city}`,
    faqs: repairFaqsForArea(data.city),
    internalLinks: [
      { label: `Gutter cleaning ${data.city}`, href: areaPath(data.slug) },
      { label: 'Gutter repairs Birmingham', href: repairAreaPath('birmingham') },
      { label: 'Gutter repairs service', href: '/services/gutter-repairs/' },
      { label: 'Gutter inspection', href: '/services/gutter-inspection/' },
      { label: 'Gutter cleaning prices', href: '/gutter-cleaning-prices/' },
    ],
    ctaHeading: `Book Your Gutter Repair in ${data.city} — Free Quote in 60 Seconds`,
    priceIntro: undefined,
    priceTo,
  };
}

export function transformSuburbGutterToRepair(data: SuburbPageData, slug: string): SuburbPageData {
  const cityData = getAreaData(slug);

  return {
    ...data,
    heroBadge: data.heroBadge.replace(/gutter/gi, 'gutter repair'),
    heroTitleLine1: transformTextToRepair(data.heroTitleLine1),
    heroTitleLine2: transformTextToRepair(data.heroTitleLine2),
    whyTitle: transformTextToRepair(data.whyTitle),
    whyParagraphs: (() => {
      const body = data.whyParagraphs.map((p) => repairSentences(p)).filter((p) => p.split(/\s+/).length >= 12); // drop short leftovers
      return body.length ? body : repairGeneratedWhyBody(data.city);
    })(),
    guarantees: (data.guarantees ?? []).map(transformTextToRepair),
    propertyTypesTitle: transformTextToRepair(data.propertyTypesTitle),
    propertyTypes: data.propertyTypes.map((row) => ({
      label: transformTextToRepair(row.label),
      detail: repairSentences(row.detail, REPAIR_ROW_FALLBACK),
    })),
    areasCoveredTitle: data.areasCoveredTitle,
    areasCoveredText: data.areasCoveredText,
    areaLinks: [
      { href: repairAreaPath(slug), label: `Gutter Repairs ${data.city}` },
      { href: areaPath(slug), label: `Gutter cleaning ${data.city}` },
      ...data.areaLinks.slice(0, 4).map((l) => ({
        href: l.href,
        label: l.label.replace(/Gutter Cleaning/g, 'Gutter Repairs').replace(/gutter cleaning/g, 'gutter repairs'),
      })),
      { href: '/services/gutter-inspection/', label: 'Gutter inspection' },
      { href: '/help/repair/', label: 'Gutter repairs' },
    ],
    faqs: repairFaqsForArea(data.city),
    postcodesTitle: transformTextToRepair(data.postcodesTitle),
    bookingTitle: transformTextToRepair(data.bookingTitle),
    blogLocality: data.blogLocality,
  };
}

/** Dedicated repair landings first, then city cleaning→repair transforms. */
export function getRepairCityLanding(slug: string): CityGutterLandingData | null {
  const dedicated = getDedicatedRepairLanding(slug);
  if (dedicated) return dedicated;

  const gutterCity = CITY_GUTTER_LANDINGS[slug];
  if (!gutterCity) return null;
  return transformCityGutterToRepair(gutterCity);
}

export function getRepairGeneratedLanding(slug: string): CityGutterLandingData | null {
  const data = getAreaData(slug);
  if (!data) return null;
  return buildRepairLandingFromCity(data);
}

export function getRepairSuburbLanding(slug: string): SuburbPageData | null {
  const suburb = getSuburbPageForSlug(slug);
  if (!suburb) return null;
  return transformSuburbGutterToRepair(suburb, slug);
}

function repairGeneratedPropertyTypes(
  name: string,
  nearby: string[],
): CityPropertyRow[] {
  const n = nearby.slice(0, 2).join(' and ') || 'surrounding areas';
  return [
    {
      label: `Victorian & Edwardian terraces (${name})`,
      detail: `Leaking joints and cracked cast iron on period properties — resealed and flow tested without ladders against brickwork.`,
    },
    {
      label: '1930s–60s semis',
      detail: `Sagging uPVC runs and loose brackets — the most common repair in ${name}. Brackets adjusted or replaced to restore proper fall.`,
    },
    {
      label: 'Post-war estates & modern homes',
      detail: `Mature street trees put weight on gutter runs — brackets snap and joints open. We repair and flow test every section.`,
    },
    {
      label: `Areas near ${n}`,
      detail: `We work across surrounding areas weekly with same-day repair availability on many routes.`,
    },
  ];
}

function repairGeneratedWhyBody(name: string): string[] {
  return [
    `Leaking gutters in ${name} overflow during heavy rain, sending water down external walls and into foundations — one of the most preventable causes of damp we see. Joints fail, brackets loosen and sections sag in neglected runs, adding weight that pulls gutters away from the fascia.`,
    `Most ${name} homeowners notice a drip or sag before calling us. We inspect the full system, fix the problem with quality materials, and test every repair with a water flow check before we leave.`,
  ];
}

function repairGeneratedInternalLinks(slug: string, name: string, nearbyAreas: string[]): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = [];
  for (const area of nearbyAreas.slice(0, 4)) {
    const nearbySlug = area.toLowerCase().replace(/\s+/g, '-');
    if (nearbySlug !== slug) {
      links.push({ label: `Gutter Repairs ${area}`, href: repairAreaPath(nearbySlug) });
    }
  }
  links.push({ label: `Gutter cleaning ${name}`, href: areaPath(slug) });
  links.push({ label: 'Gutter inspection', href: '/services/gutter-inspection/' });
  links.push({ label: 'Gutter repairs guide', href: '/help/repair/' });
  return links.slice(0, 6);
}

export function buildRepairLandingFromCity(input: CityData & { streets?: string[]; hubSlug?: string }): CityGutterLandingData | null {
  const { slug, name, postcodes, nearbyAreas, geo, priceFrom, priceTo } = input;
  const pcLabel = postcodes.length ? postcodes.join(', ') : 'local postcodes';
  const repairFrom = repairPriceFrom(priceFrom);
  const repairTo = repairPriceTo(priceTo);

  const areasInline = [
    name,
    ...nearbyAreas.slice(0, 8),
  ].join(' | ');

  return {
    slug,
    city: name,
    titleTag: `Gutter Repairs ${name} | Leaks, Sagging & Broken Gutters Fixed | WOW Gutters Ltd`,
    metaDescription: `Expert gutter repairs in ${name} from £${repairFrom}. Leaking joints, sagging runs, cracked sections — fixed with full flow testing. Postcodes ${pcLabel}. Call WOW Gutters Ltd: 07421 433910.`,
    h1: `Gutter Repairs ${name} — Leaks, Sagging & Broken Gutters Fixed`,
    heroIntro: `WOW Gutters Ltd provides professional gutter repairs in ${name} (${pcLabel}). From leaking joints on terraced homes to sagging uPVC runs on semis and bracket replacements on detached properties, we fix every type of gutter problem. Every repair is flow-tested before we leave.`,
    whyTitle: `Why ${name} Homes Need Professional Gutter Repairs`,
    whyBody: repairGeneratedWhyBody(name),
    localSpotlight: undefined,
    guarantees: [
      'Full water flow testing and full public liability insurance',
      'Leaking joints, sagging runs and cracked sections all fixed',
      'Water flow test after every repair to confirm proper drainage',
      'Honest advice if replacement is more cost-effective than repair',
      'Before & after photos provided on every repair job',
      'Fully insured — comprehensive public liability cover on every visit',
    ],
    propertyTypesTitle: `Gutter Repairs for All Property Types in ${name}`,
    propertyTypes: repairGeneratedPropertyTypes(name, nearbyAreas),
    areasTitle: `Areas We Cover Around ${name}`,
    areasInline,
    faqsTitle: `FAQs — Gutter Repairs ${name}`,
    faqs: repairFaqsForArea(name),
    geo,
    internalLinks: repairGeneratedInternalLinks(slug, name, nearbyAreas),
    nearbyAreas,
    postcodes,
    ctaHeading: `Book Your Gutter Repair in ${name} — Free Quote in 60 Seconds`,
    priceTo: repairTo,
  };
}

export function buildBirminghamRepairLanding(): CityGutterLandingData {
  const city = getAreaData('birmingham');
  const postcodes = city?.postcodes ?? ['B1', 'B13', 'B14', 'B15', 'B16', 'B17', 'B23', 'B27', 'B28', 'B29', 'B31', 'B43', 'B73', 'B74', 'B76'];
  const nearbyAreas = city?.nearbyAreas ?? ['Solihull', 'Sutton Coldfield', 'Wolverhampton', 'Walsall', 'Dudley', 'West Bromwich'];
  const priceFrom = repairPriceFrom(50);
  const priceTo = repairPriceTo(140);

  return {
    slug: 'birmingham',
    city: 'Birmingham',
    titleTag: 'Gutter Repairs Birmingham | Leaks, Sagging & Broken Gutters Fixed | WOW Gutters Ltd',
    metaDescription:
      'Expert gutter repairs in Birmingham. Leaking joints, sagging runs, cracked sections, broken brackets — diagnosed and fixed with full flow testing. Call WOW Gutters Ltd: 07421 433910.',
    h1: 'Gutter Repairs Birmingham — Leaks, Sagging & Broken Gutters Fixed',
    heroIntro:
      'WOW Gutters Ltd provides professional gutter repairs across Birmingham and all surrounding West Midlands postcodes. From leaking joints on Victorian terraces in Moseley to sagging uPVC runs on semis in Sutton Coldfield and bracket replacements on detached homes across B15–B76, we fix every type of gutter problem. Every repair is flow-tested before we leave.',
    whyTitle: 'Why Birmingham Homes Need Professional Gutter Repairs',
    whyBody: [
      'A leaking gutter rarely fixes itself. Water that misses the downpipe ends up against your walls, saturating brickwork, rotting fascias, and finding its way into your home. In Birmingham\'s damp West Midlands climate, small gutter issues escalate quickly into structural problems.',
      'Tree-lined suburbs such as Moseley, Harborne, Sutton Coldfield and Kings Heath see more gutter damage as debris weight pulls brackets loose and joints open over time. Professional repair with thorough flow testing is the most cost-effective way to protect your property.',
    ],
    guarantees: [
      'Full water flow testing and full public liability insurance',
      'Leaking joints, sagging runs and cracked sections all fixed',
      'Water flow test after every repair to confirm proper drainage',
      'Honest advice if replacement is more cost-effective than repair',
      'Before & after photos provided on every repair job',
      'Fully insured — comprehensive public liability cover on every visit',
    ],
    propertyTypesTitle: 'Gutter Repairs for All Birmingham Property Types',
    propertyTypes: [
      { label: 'Victorian & Edwardian terraces', detail: 'Period properties across inner Birmingham — leaking cast iron and uPVC joints resealed and flow tested.' },
      { label: '1930s–60s semis', detail: 'The most common Birmingham housing stock. Sagging uPVC runs rehung with new brackets to restore proper fall.' },
      { label: 'Large detached homes', detail: 'Sutton Coldfield, Edgbaston and Solihull detached properties — complex gutter runs inspected and repaired in a single visit.' },
      { label: 'Flats & managed blocks', detail: 'We coordinate with managing agents, provide photographic documentation, and can schedule planned maintenance programmes.' },
    ],
    extraSections: [
      {
        heading: 'Areas We Cover Around Birmingham',
        paragraphs: [
          'We repair gutters in every Birmingham postcode and in the towns around the city. Choose your area for local details:',
        ],
        links: [
          { label: 'Solihull', href: '/gutter-cleaning-solihull/' },
          { label: 'Sutton Coldfield', href: '/gutter-cleaning-sutton-coldfield/' },
          { label: 'West Bromwich', href: '/gutter-cleaning-west-bromwich/' },
          { label: 'Walsall', href: '/gutter-cleaning-walsall/' },
          { label: 'Dudley', href: '/gutter-cleaning-dudley/' },
        ],
      },
    ],
    areasTitle: 'Areas We Cover Around Birmingham',
    areasInline:
      'Moseley, Harborne, Edgbaston, Kings Heath, Sutton Coldfield, Erdington, Selly Oak, Northfield, Acocks Green, Hall Green, Solihull, West Bromwich, Walsall, Wolverhampton, Dudley',
    faqsTitle: 'FAQs — Gutter Repairs Birmingham',
    localSpotlight: undefined,
    faqs: repairFaqsForArea('Birmingham'),
    geo: city?.geo ?? { latitude: 52.4862, longitude: -1.8904 },
    internalLinks: [
      { label: 'Gutter Repairs Solihull', href: repairAreaPath('solihull') },
      { label: 'Gutter cleaning Birmingham', href: '/gutter-cleaning-birmingham/' },
      { label: 'Gutter inspection', href: '/services/gutter-inspection/' },
    ],
    nearbyAreas,
    postcodes,
    ctaHeading: 'Book Your Birmingham Gutter Repair — Free Quote in 60 Seconds',
    priceTo,
  };
}
