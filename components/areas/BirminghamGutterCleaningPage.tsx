/**
 * Gutter cleaning Birmingham — page copy aligned with gutter-cleaning-birmingham.pdf
 */
import Link from 'next/link';
import HeroVideo from '@/components/media/HeroVideo';
import type { LucideIcon } from 'lucide-react';
import { ShieldCheck, Phone, Check, Building2, Home, Warehouse, Cable, Images, Shield } from 'lucide-react';
import { colors } from '@/constants/colors';
import { areaPath } from '@/lib/areaSlugs';
import BirminghamFAQ from '@/components/areas/BirminghamFAQ';
import AreaBlogSnippet from '@/components/areas/AreaBlogSnippet';
import AreaRecentWork from '@/components/areas/AreaRecentWork';
import { REAL_GUTTER_JOBS, realGutterJobsFor } from '@/constants/realGutterJobs';
import AreaContactMap from '@/components/areas/AreaContactMap';
import AreaServicesHub from '@/components/navigation/AreaServicesHub';
import GoogleReviewsBlock from '@/components/sections/GoogleReviewsBlock';
import { GUTTER_PRICING_PACKAGES, GUTTER_ADDON_SERVICES, formatGbp } from '@/constants/gutterPricing';

const BIRMINGHAM_AREA_LINKS: { slug: string; label: string }[] = [
  { slug: 'edgbaston', label: 'Edgbaston' },
  { slug: 'harborne', label: 'Harborne' },
  { slug: 'moseley', label: 'Moseley' },
  { slug: 'kings-heath', label: 'Kings Heath' },
  { slug: 'erdington', label: 'Erdington' },
  { slug: 'selly-oak', label: 'Selly Oak' },
  { slug: 'northfield', label: 'Northfield' },
  { slug: 'acocks-green', label: 'Acocks Green' },
  { slug: 'hall-green', label: 'Hall Green' },
  { slug: 'great-barr', label: 'Great Barr' },
  { slug: 'kings-norton', label: 'Kings Norton' },
  { slug: 'bournville', label: 'Bournville' },
  { slug: 'yardley', label: 'Yardley' },
  { slug: 'quinton', label: 'Quinton' },
  { slug: 'sutton-coldfield', label: 'Sutton Coldfield' },
  { slug: 'lea-hall', label: 'Lea Hall' },
];

const NEARBY_TOWN_LINKS: { slug: string; label: string }[] = [
  { slug: 'solihull', label: 'Solihull' },
  { slug: 'west-bromwich', label: 'West Bromwich' },
  { slug: 'smethwick', label: 'Smethwick' },
  { slug: 'oldbury', label: 'Oldbury' },
  { slug: 'halesowen', label: 'Halesowen' },
  { slug: 'dudley', label: 'Dudley' },
  { slug: 'walsall', label: 'Walsall' },
  { slug: 'wolverhampton', label: 'Wolverhampton' },
  { slug: 'stourbridge', label: 'Stourbridge' },
];

/** Hero USP tags with icons. */
const HERO_USP_PILLS: { label: string; Icon: LucideIcon }[] = [
  { label: 'No ladders', Icon: Cable },
  { label: 'Before & after photos', Icon: Images },
  { label: 'Fully insured', Icon: Shield },
];

const PDF_BENEFITS = [
  {
    title: 'Ground-level vacuum system',
    body: 'No ladders placed against your property, zero risk of fascia damage.',
  },
  {
    title: 'Up to 4 storeys',
    body: 'Reaches all Birmingham homes, flats and commercial buildings.',
  },
  {
    title: 'Before & after photos',
    body: 'Visual proof of every clean, sent directly to you.',
  },
  {
    title: 'Downpipe clearing included',
    body: 'We flush and test every downpipe as standard.',
  }
] as const;

const PDF_PROCESS = [
  {
    step: 1,
    title: 'Assessment',
    body: 'We inspect your gutters and downpipes before starting, identifying all blockages, damaged sections, and areas of concern. We tell you exactly what we find.',
  },
  {
    step: 2,
    title: 'Vacuum clean',
    body: 'Using our high-reach vacuum system, we remove all debris — leaves, moss, silt, bird debris — directly into a sealed collection unit. No mess left behind.',
  },
  {
    step: 3,
    title: 'Downpipe check',
    body: 'We flush and test every downpipe to confirm water flows freely. If a downpipe is blocked, we clear it as part of the standard service at no extra charge.',
  },
  {
    step: 4,
    title: 'Photos & report',
    body: 'We photograph your gutters before and after the clean, then send you the images. We also flag any damage or repairs needed — honestly, without pressure.',
  },
] as const;

const PDF_ISSUES = [
  {
    tag: 'Most common',
    title: 'Leaf & debris build-up',
    body: "Birmingham's dense tree canopy fills gutters rapidly each autumn. Our vacuum removes all leaf and organic debris completely, restoring full gutter flow.",
  },
  {
    tag: 'Year-round',
    title: 'Moss & algae growth',
    body: 'Moss narrows gutter channels and adds significant weight. Left uncleared, it accelerates joint failure and bracket damage. We remove it all at root level.',
  },
  {
    tag: 'Urgent',
    title: 'Overflowing gutters',
    body: 'Water cascading over gutters during rainfall is a clear sign of blockage. We clear the cause and test the full system to prevent it happening again.',
  },
  {
    tag: 'Included',
    title: 'Blocked downpipes',
    body: 'Downpipe blockages are the most common cause of water backing up into gutters. We clear and flush every downpipe as part of the standard service.',
  },
  {
    tag: 'Winter risk',
    title: 'Ice & freeze damage',
    body: 'Standing water in blocked gutters freezes in winter, expanding and cracking joints. A pre-winter clean eliminates this risk entirely.',
  },
  {
    tag: 'Common',
    title: 'Bird & pest debris',
    body: 'Bird nests and droppings block gutter outlets and attract further pests. We remove all nesting material and debris safely and hygienically.',
  },
] as const;

const PDF_PROPERTY_ROWS: { type: string; issue: string; approach: string }[] = [
  {
    type: 'Victorian & Edwardian terraces',
    issue: 'Older cast iron or aged uPVC systems, often neglected for years',
    approach: 'Careful vacuum clean preserving original features; condition report included',
  },
  {
    type: '1950s–70s semi-detached',
    issue: 'Standard uPVC runs with heavy leaf and moss accumulation',
    approach: 'Thorough vacuum clean, downpipe flush, bracket inspection',
  },
  {
    type: 'Modern detached houses',
    issue: '2–3 storeys; debris over extensions and garage roofs',
    approach: 'Full reach vacuum system covers all sections including conservatory gutters',
  },
  {
    type: 'Bungalows',
    issue: 'Lower gutters but moss build-up still causes overflow',
    approach: 'Quick, affordable clean; same professional standard and flow testing',
  },
  {
    type: 'Flats & apartment blocks',
    issue: 'Multi-storey access; landlord maintenance requirements',
    approach: '4-storey reach; commercial rates for landlords and managing agents',
  },
  {
    type: 'Commercial properties',
    issue: 'Planned maintenance obligations; large gutter runs',
    approach: 'Maintenance contracts available; flexible out-of-hours scheduling',
  },
];

const COVERAGE_LINKS: { label: string; slug: string }[] = [
  { label: 'Solihull', slug: 'solihull' },
  { label: 'Wolverhampton', slug: 'wolverhampton' },
  { label: 'Walsall', slug: 'walsall' },
  { label: 'Coventry', slug: 'coventry' },
  { label: 'Dudley', slug: 'dudley' },
  { label: 'Sandwell & West Bromwich', slug: 'sandwell' },
  { label: 'Worcester', slug: 'worcester' },
  { label: 'Bromsgrove', slug: 'bromsgrove' },
  { label: 'Redditch', slug: 'redditch' },
  { label: 'Kidderminster', slug: 'kidderminster' },
  { label: 'Malvern', slug: 'malvern' },
  { label: 'Evesham', slug: 'evesham' },
];

/** Dec 8 2026: district-by-district notes, written for this page only (not reused on suburb pages). */
const DISTRICT_NOTES: { area: string; postcodes: string; slug?: string; note: string }[] = [
  {
    area: 'Edgbaston',
    postcodes: 'B15, B16',
    slug: 'edgbaston',
    note: 'Tall Victorian and Georgian villas under big mature trees. Many are three storeys with long runs at the back, so we clear them from the ground with the vacuum pole, never a ladder on the stonework.',
  },
  {
    area: 'Harborne & Quinton',
    postcodes: 'B17, B32',
    slug: 'harborne',
    note: 'Edwardian terraces and semis on tree-lined roads. Leaves and moss collect where the front gutter meets the bay roof, and the shared downpipes between terraces block often.',
  },
  {
    area: 'Moseley & Kings Heath',
    postcodes: 'B13, B14',
    slug: 'moseley',
    note: 'Large Victorian houses and long terraces with back extensions. The low gutters over the kitchen extension fill fastest, and the camera shows what the main roof gutter is hiding.',
  },
  {
    area: 'Selly Oak & Bournville',
    postcodes: 'B29, B30',
    slug: 'selly-oak',
    note: 'A mix of shared student houses and family homes with big gardens and old trees. We work with landlords and letting agents and send the photos straight to them.',
  },
  {
    area: 'Hall Green, Acocks Green & Yardley',
    postcodes: 'B25, B26, B27, B28',
    slug: 'hall-green',
    note: '1930s semis with bay windows and tiled porch roofs. The small gutter above the bay is easy to miss, so we clear it on every visit as part of the price.',
  },
  {
    area: 'Erdington & Great Barr',
    postcodes: 'B23, B24, B43, B44',
    slug: 'erdington',
    note: 'Inter-war and post-war semis, many with garages and lean-to roofs. Debris from the main roof washes down onto the lower roofs and blocks their gutters too.',
  },
  {
    area: 'Northfield & Kings Norton',
    postcodes: 'B30, B31, B38',
    slug: 'northfield',
    note: 'Estates of semis and bungalows near the Lickey Hills and the canal. Moss is the main problem here, more than leaves, and it grows back fastest on north-facing roofs.',
  },
  {
    area: 'Sutton Coldfield',
    postcodes: 'B72 to B76',
    slug: 'sutton-coldfield',
    note: 'Larger detached homes, many close to Sutton Park. Long gutter runs, conservatories and garages mean these jobs usually go on our Premium Service, from £200.',
  },
  {
    area: 'City centre & Jewellery Quarter',
    postcodes: 'B1 to B5, B18',
    note: 'Flats, offices and converted workshops up to four storeys. We work from the pavement or the car park, so there is no scaffold, no tower and no road closure.',
  },
];

const WHATSAPP_QS = [
  'How much is gutter cleaning for my property?',
  'Can you repair leaking or damaged gutters?',
  'Do you have availability this week?',
  'Could I get a fast quote for my home?',
] as const;

const WA = 'https://wa.me/447421433910';

export default function BirminghamGutterCleaningPage() {

  return (
    <main className="bg-white area-page-wrapper">
      <section className="area-hero-section">
        <div className="hero-video-wrapper">
          <HeroVideo className="hero-video" />
          <div className="area-hero-overlay" />
        </div>

        <div className="area-hero-content">
          <div className="hero-badge animate-fade-in-up">
            <ShieldCheck className="w-4 h-4" style={{ color: colors.primary }} />
            <span className="hero-badge-text">Local Birmingham specialists • Same-day booking</span>
          </div>

          <h1 className="hero-title animate-fade-in-up delay-100">
            {/* Option A: Birmingham districts & postcodes directory (lib/birminghamFocus.ts). */}
            <span className="title-line">Birmingham Areas &amp;</span>
            {' '}<br />
            <span className="title-accent" style={{ color: colors.primary }}>
              Postcodes We Cover
            </span>
          </h1>

          <div className="flex flex-wrap justify-center gap-2 mb-6 max-w-2xl animate-fade-in-up delay-150">
            {HERO_USP_PILLS.map(({ label, Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wide px-3 py-2 rounded-md bg-black/30 border border-white/20 text-white"
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" style={{ color: colors.primary }} aria-hidden />
                {label}
              </span>
            ))}
          </div>

          <p className="hero-subtitle hidden md:block">
            Fixed-price gutter cleaning in every Birmingham postcode, from £100. Ground-level vacuum, no ladders,
            downpipes flushed and before &amp; after photos of every job.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-4 w-full max-w-xl animate-fade-in-up delay-300">
            <Link href="/quote/" className="hero-primary-btn-link hero-primary-btn flex-1">
              <span className="btn-arrow">&#9658;</span>
              <span className="btn-label">
                Get a <span className="btn-free">FREE</span> quote
              </span>
            </Link>
            <a
              href="tel:07421433910"
              className="hero-primary-btn-link flex-1 min-h-[56px] flex items-center justify-center gap-2 rounded-full border-2 border-white/40 text-white font-bold text-lg hover:bg-white/10 transition-colors"
            >
              <Phone className="w-5 h-5" />
              07421 433910
            </a>
          </div>
        </div>

        <div className="hero-wave-bottom">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,60 C480,0 960,0 1440,60 L1440,60 L0,60 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* Reviews straight after the hero, like the homepage (Nov 2026) */}
      <GoogleReviewsBlock city="Birmingham" className="bg-white" />

      {/* Dec 8 2026: short answer first, for searchers and for Google's snippet. */}
      <section className="px-4 py-8 bg-white" aria-labelledby="bham-summary-heading">
        <div className="max-w-3xl mx-auto text-slate-700 text-base md:text-lg leading-relaxed space-y-4">
          <h2 id="bham-summary-heading" className="text-2xl md:text-3xl font-black text-slate-900 text-center">
            Birmingham gutter cleaning at a glance
          </h2>
          <ul className="grid sm:grid-cols-2 gap-3 text-base">
            <li><strong>Price:</strong> 2-bed £100, 3-bed £110, 4+ bed from £200. No VAT added, no call-out fee.</li>
            <li><strong>Where:</strong> every Birmingham postcode, B1 to B76, plus Solihull and the Black Country.</li>
            <li><strong>How:</strong> a vacuum pole worked from the ground, up to four storeys. No ladders on your walls.</li>
            <li><strong>Proof:</strong> before &amp; after photos of every section, sent to your phone the same day.</li>
          </ul>
          <p>
            WOW Gutters Ltd is a Birmingham company. Our base is on Ryland Street in B16, near Five Ways, so most
            of the city is under half an hour away. Call or WhatsApp in the morning and we can often clear your
            gutters the same day.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: colors.primary }}>
            Local gutter cleaning specialists
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 leading-tight">
            Why Birmingham gutters need regular professional cleaning
          </h2>
          <div className="text-slate-600 text-lg leading-relaxed space-y-5 text-left">
            <p>
              Birmingham has one of the densest urban tree canopies of any UK city. From the mature oaks lining
              Edgbaston&apos;s streets to the established gardens of Sutton Coldfield and Moseley, autumn leaf fall fills
              gutters rapidly — and Birmingham&apos;s above-average annual rainfall of around 750mm means blocked gutters can
              cause serious water damage within weeks.
            </p>
            <p>
              When gutters overflow, water runs down your external walls instead of safely away via the downpipe. Over time
              this leads to damp patches, staining on brickwork, damage to window frames, and in severe cases, penetration
              into the foundations. The repair costs for water damage caused by blocked gutters are consistently far higher
              than the cost of an annual clean.
            </p>
            <p>
              Most Birmingham homes need their gutters cleaned once or twice a year — late autumn (October–November) being
              the most critical time, with a spring clean in April or May for properties with significant tree coverage.
            </p>
          </div>
        </div>
      </section>

      {/* Dec 8 2026: district-by-district notes (unique to this page). */}
      <section className="py-16 md:py-20 px-4 bg-slate-50 border-b border-slate-100" aria-labelledby="bham-districts-heading">
        <div className="max-w-6xl mx-auto">
          <h2 id="bham-districts-heading" className="text-3xl md:text-4xl font-black text-slate-900 mb-4 text-center">
            Gutter cleaning across Birmingham, district by district
          </h2>
          <p className="text-slate-600 text-center max-w-3xl mx-auto mb-10">
            Birmingham&apos;s homes differ a lot from one side of the city to the other, and so do their gutter
            problems. This is what we find most often in each part of the city.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DISTRICT_NOTES.map((d) => (
              <article key={d.area} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-black text-slate-900">
                  {d.slug ? (
                    <Link href={areaPath(d.slug)} className="hover:text-[#0f766e] hover:underline underline-offset-2">
                      {d.area}
                    </Link>
                  ) : (
                    d.area
                  )}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider mt-1" style={{ color: colors.primary }}>
                  {d.postcodes}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed mt-3">{d.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Real B9 job, owner-supplied photos (Nov 2026) */}
      <AreaRecentWork
        jobs={realGutterJobsFor('birmingham')}
        heading="Recent Gutter Cleaning in Birmingham B9 – Real Before & After"
        intro="Unedited photos from a WOW Gutters job in B9, taken with our pole camera. Every Birmingham clean comes with photos like these."
      />

      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-center text-slate-900 mb-10">
            What you get with WOW Gutters Ltd in Birmingham
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PDF_BENEFITS.map((b) => (
              <li
                key={b.title}
                className="flex gap-3 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm"
              >
                <span
                  className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: colors.primaryGradient }}
                >
                  <Check className="w-4 h-4 text-white" />
                </span>
                <div>
                  <p className="font-bold text-slate-900">{b.title}</p>
                  <p className="text-slate-600 text-sm mt-1 leading-relaxed">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:07421433910"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold text-lg shadow-lg hover:opacity-95 transition-opacity"
              style={{ background: colors.primaryGradient }}
            >
              <Phone className="w-5 h-5" />
              Get a same-day quote — 07421 433910
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { label: 'Google rating', value: '4.9★' },
              { label: 'Liability insurance', value: 'Fully insured' },
              { label: 'Storeys reach', value: '4' },
              { label: 'Days a week', value: '7' },
            ].map((s) => (
              <div key={s.label} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <p className="text-3xl font-black" style={{ color: colors.primary }}>
                  {s.value}
                </p>
                <p className="text-sm font-semibold text-slate-600 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-600 mt-10 max-w-2xl mx-auto">
            Call our Birmingham team now for a fast, friendly quote. We cover all Birmingham postcodes and can often book
            same-day or next-day.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-center mb-3" style={{ color: colors.primary }}>
            Our process
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-center text-slate-900 mb-4">
            Our gutter cleaning process — safe, thorough, no mess
          </h2>
          <p className="text-center text-slate-600 max-w-2xl mx-auto mb-12">
            Every WOW Gutters Ltd job in Birmingham follows the same four-step process — from the moment we arrive to the
            moment we leave, with photo proof throughout.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {PDF_PROCESS.map((p) => (
              <div
                key={p.step}
                className="relative p-8 rounded-2xl border border-slate-200 bg-slate-50/80 hover:border-[#19C58B]/40 transition-colors"
              >
                <span className="absolute top-6 right-6 text-5xl font-black text-slate-200 select-none" aria-hidden>
                  {p.step}
                </span>
                <p className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: colors.primary }}>
                  Step {p.step}
                </p>
                <h3 className="text-xl font-black text-slate-900 mb-3">{p.title}</h3>
                <p className="text-slate-600 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-4">
            Typical gutter issues we resolve in Birmingham
          </h2>
          <p className="text-center text-slate-400 max-w-2xl mx-auto mb-12 text-sm">
            The problems we clear most often on Birmingham homes and businesses.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PDF_ISSUES.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl p-6 bg-white/5 border border-white/10 hover:border-white/25 transition-colors"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#34e3b6]">{c.tag}</span>
                <h3 className="text-lg font-bold mt-2 mb-2">{c.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 bg-white overflow-x-auto">
        <div className="max-w-7xl mx-auto min-w-[min(100%,720px)]">
          <div className="flex items-center gap-3 mb-4 justify-center md:justify-start flex-wrap">
            <Building2 className="w-8 h-8" style={{ color: colors.primary }} />
            <Home className="w-7 h-7 text-slate-400" />
            <Warehouse className="w-7 h-7 text-slate-400" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 text-center md:text-left">
            Gutter cleaning for every Birmingham property type
          </h2>
          <p className="text-slate-600 mb-10 max-w-3xl text-center md:text-left mx-auto md:mx-0">
            Birmingham&apos;s housing stock is one of the most diverse in the UK — from Victorian terraces to modern
            commercial buildings. We handle all of them.
          </p>
          <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200">
                  <th className="p-4 font-black text-slate-900">Property type</th>
                  <th className="p-4 font-black text-slate-900 hidden md:table-cell">Common gutter issue in Birmingham</th>
                  <th className="p-4 font-black text-slate-900">Our approach</th>
                </tr>
              </thead>
              <tbody>
                {PDF_PROPERTY_ROWS.map((row) => (
                  <tr key={row.type} className="border-b border-slate-100 last:border-0 bg-white hover:bg-slate-50/80">
                    <td className="p-4 font-bold text-slate-900 align-top">{row.type}</td>
                    <td className="p-4 text-slate-600 align-top hidden md:table-cell">{row.issue}</td>
                    <td className="p-4 text-slate-700 align-top">{row.approach}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Nov 25 2026: Birmingham price list. Competitors ranking above us (Ben's Gutters, GutterPRO) show
          prices or instant quotes; this page showed none. Prices come from constants/gutterPricing.ts so
          they always match the rest of the site. */}
      <section id="birmingham-gutter-cleaning-prices" className="py-16 md:py-20 px-4 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 text-center md:text-left">
            Gutter cleaning prices in Birmingham
          </h2>
          <p className="text-slate-600 mb-10 max-w-3xl text-center md:text-left mx-auto md:mx-0">
            Fixed prices for homes across Birmingham, with no call-out fee. Every clean includes full gutter clearance,
            a downpipe check and before &amp; after photos sent to your phone. Homes with four or more bedrooms go on
            our Premium Service.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {GUTTER_PRICING_PACKAGES.map((pkg) => (
              <div
                key={pkg.title}
                className={`rounded-2xl bg-white p-6 shadow-sm border ${'popular' in pkg && pkg.popular ? 'border-emerald-500 ring-2 ring-emerald-500/30' : 'border-slate-200'}`}
              >
                <h3 className="text-lg font-black text-slate-900">{pkg.title}</h3>
                <p className="mt-2 text-4xl font-black" style={{ color: colors.primary }}>
                  {pkg.title === 'Premium Service' ? `from ${formatGbp(pkg.price)}` : formatGbp(pkg.price)}
                </p>
                <p className="mt-2 text-sm text-slate-600">{pkg.description}</p>
                <ul className="mt-4 space-y-2">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: colors.primary }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Extra services in Birmingham and their prices</caption>
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200">
                  <th className="p-4 font-black text-slate-900">Add-on service in Birmingham</th>
                  <th className="p-4 font-black text-slate-900">Price</th>
                </tr>
              </thead>
              <tbody>
                {GUTTER_ADDON_SERVICES.map((s) => (
                  <tr key={s.title} className="border-b border-slate-100 last:border-0">
                    <td className="p-4 text-slate-800">
                      <span className="font-bold">{s.title}</span>
                      <span className="block text-slate-500">{s.description}</span>
                    </td>
                    <td className="p-4 font-black text-slate-900 whitespace-nowrap">
                      {'startingFrom' in s && s.startingFrom ? `from ${formatGbp(s.price)}` : formatGbp(s.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-center md:text-left">
            <Link href="/quote/" className="font-bold underline underline-offset-2" style={{ color: colors.primary }}>
              Get your exact Birmingham price in 60 seconds
            </Link>{' '}
            <span className="text-slate-600">or call 07421 433910.</span>
          </p>
        </div>
      </section>

      {/* Oct 31 2026: removed the 'Complete Exterior Property Solutions' block — identical on every area page (duplicate content). */}

      <section className="relative overflow-hidden border-t border-white/10 bg-gradient-to-r from-[#0b1634] via-[#0f2347] to-[#0b1f3f] py-20 px-4">
        <div className="pointer-events-none absolute -left-20 -bottom-12 h-72 w-[68%] -rotate-6 rounded-[40%] bg-[#19C58B]/30 blur-[1px]" />
        <div className="pointer-events-none absolute -right-8 -top-12 h-52 w-[45%] rotate-6 rounded-[35%] bg-[#2dd4bf]/24 blur-[1px]" />

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-10 md:flex-row md:items-center md:justify-between">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-[#f8fafc] tracking-tight">
              Need a fast answer?{' '}
              <span className="text-[#34e3b6]">Message us on WhatsApp</span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#dbe7ff]/88 max-w-xl">
              Our Birmingham team responds quickly to WhatsApp messages. One tap and we&apos;ll help you with quotes,
              availability and advice.
            </p>
          </div>

          <div className="w-full max-w-[560px] rounded-2xl border border-white/20 bg-[#f8fafc]/96 p-4 md:p-6 shadow-[0_18px_45px_rgba(4,12,32,0.45)]">
            <h3 className="mb-4 text-center text-2xl md:text-3xl font-black text-[#0f1e3d]">Ask us a question</h3>
            <p className="text-center text-sm text-slate-600 mb-4">
              Tap to send directly to our team — we reply fast.
            </p>
            <div className="space-y-2">
              {WHATSAPP_QS.map((question) => (
                <div
                  key={question}
                  className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 hover:bg-[#e6f9f1] transition-colors"
                >
                  <span className="text-[15px] md:text-base text-[#1c2a44] font-semibold">
                    &quot;{question}&quot;
                  </span>
                  <a
                    href={`${WA}?text=${encodeURIComponent(`Hi, I am in Birmingham. ${question}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-md bg-[#19C58B] px-4 py-1.5 text-base font-black text-white hover:bg-[#0fb272] transition-colors inline-flex items-center gap-1.5 shadow-[0_6px_14px_rgba(22,199,132,0.35)]"
                  >
                    Ask
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="py-16 px-4 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-center mb-3" style={{ color: colors.primary }}>
            More services
          </p>
          <h2 className="text-2xl md:text-3xl font-black text-center text-slate-900 mb-4">
            Our full range of services in Birmingham
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              href="/services/roof-cleaning/"
              className="group p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-[#19C58B]/50 hover:shadow-lg transition-all"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-orange-700 mb-2">Popular</p>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-[#0f766e] mb-2">
                Roof cleaning &amp; moss removal
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Safe soft-wash roof cleaning and moss treatment in Birmingham. Protects tiles, extends roof life, improves
                appearance.
              </p>
            </Link>
            <Link
              href="/services/upvc-cleaning/"
              className="group p-8 rounded-2xl border border-slate-200 bg-white hover:border-[#19C58B]/50 hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-black text-slate-900 group-hover:text-[#0f766e] mb-2">
                Exterior uPVC cleaning
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Hot purified water cleaning for fascias, soffits, frames and conservatories. Streak-free, bright finish every
                time.
              </p>
            </Link>
            <Link
              href="/services/gutter-repairs/"
              className="group p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-[#19C58B]/50 hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-black text-slate-900 group-hover:text-[#0f766e] mb-2">Gutter repairs</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Leaking joints, broken brackets, sagging sections. Fast repairs with full flow testing by trained
                engineers.
              </p>
            </Link>
            <Link
              href="/services/gutter-inspection/"
              className="group p-8 rounded-2xl border border-slate-200 bg-white hover:border-[#19C58B]/50 hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-black text-slate-900 group-hover:text-[#0f766e] mb-2">Free gutter inspection</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Expert roof and gutter inspection — no charge. We identify issues early and give honest advice before work
                starts.
              </p>
            </Link>
            <Link
              href="/services/commercial-gutter-cleaning/"
              className="group p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-[#19C58B]/50 hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-black text-slate-900 group-hover:text-[#0f766e] mb-2">
                Commercial gutter cleaning
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Reliable maintenance for offices, retail, schools and landlords. Planned contracts and flexible scheduling
                available.
              </p>
            </Link>
            <Link
              href="/services/conservatory/"
              className="group p-8 rounded-2xl border border-slate-200 bg-white hover:border-[#19C58B]/50 hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-black text-slate-900 group-hover:text-[#0f766e] mb-2">
                Conservatory gutter cleaning
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Specialist access equipment for gutters over conservatories and porches — a common challenge on Birmingham
                homes.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* SEO (Dec 2026): hub → spoke links so every Birmingham area page gets link equity from the money page. */}
      <section aria-labelledby="bham-areas-heading" className="py-16 px-4 bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto">
          <h2 id="bham-areas-heading" className="text-3xl md:text-4xl font-black text-slate-900 text-center mb-3">
            Areas we cover in Birmingham
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-8">
            Same fixed prices and ground-level vacuum service in every Birmingham postcode. Pick your area for local details.
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 list-none p-0 m-0">
            {BIRMINGHAM_AREA_LINKS.map(({ slug, label }) => (
              <li key={slug}>
                <Link
                  href={areaPath(slug)}
                  className="block rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:border-[#19C58B] hover:text-[#0f9e6e] transition-colors"
                >
                  Gutter cleaning {label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="text-xl font-bold text-slate-900 text-center mt-10 mb-4">Nearby towns</h3>
          <ul className="flex flex-wrap justify-center gap-3 list-none p-0 m-0">
            {NEARBY_TOWN_LINKS.map(({ slug, label }) => (
              <li key={slug}>
                <Link
                  href={areaPath(slug)}
                  className="inline-block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-[#19C58B] transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BirminghamFAQ />


      <section
        className="py-16 px-4 border-t border-slate-200"
        style={{ background: `linear-gradient(180deg, ${colors.lightGray} 0%, #fff 100%)` }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Book your gutter clean in Birmingham — free quote in 60 seconds
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link href="/quote/" className="hero-primary-btn-link hero-primary-btn w-full sm:w-auto min-w-[240px]">
              <span className="btn-arrow">&#9658;</span>
              <span className="btn-label">
                Get a <span className="btn-free">FREE</span> quote online
              </span>
            </Link>
            <a
              href={`${WA}?text=${encodeURIComponent('Hi, I would like a quote for gutter cleaning in Birmingham.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-w-[240px] inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full border-2 font-bold border-[#19C58B] text-[#0f766e] hover:bg-[#ecfdf5] transition-colors"
            >
              WhatsApp us
            </a>
          </div>
          <p className="text-slate-800 font-semibold mb-1">
            Call us:{' '}
            <a href="tel:07421433910" className="hover:underline">
              07421 433910
            </a>
          </p>
          <p className="text-slate-600 text-sm mb-1">
            Email:{' '}
            <a href="mailto:support@wowgutters.co.uk" className="hover:underline">
              support@wowgutters.co.uk
            </a>
          </p>
          <p className="text-slate-500 text-sm">
            Open 24 hours a day, 7 days a week
          </p>
          <p className="text-slate-500 text-sm mt-6 max-w-lg mx-auto">
            WOW Gutters Ltd — professional gutter cleaning and roofline services across Birmingham, West Midlands and
            Worcestershire. Trusted on Google. Same-day bookings available.
          </p>
        </div>
      </section>

      <AreaBlogSnippet locality="Birmingham" />
      <AreaRecentWork
        jobs={REAL_GUTTER_JOBS}
        heading="Recent Gutter Cleaning Jobs – Real Before & After Photos"
        intro="These are real photos from WOW Gutters jobs, not stock images. It is the same proof you get after we clean your gutters in Birmingham: before & after photos of every run we clear."
      />
      <AreaContactMap variant="birmingham" />
      <AreaServicesHub currentSlug="birmingham" serviceKind="gutter" cityName="Birmingham" />

      <style>{`
        .area-page-wrapper { overflow-x: hidden; }
        .area-hero-section {
          position: relative;
          min-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow-x: hidden;
          overflow-y: visible;
          background-color: #0f172a;
        }
        .hero-video-wrapper { position: absolute; inset: 0; z-index: 1; }
        .hero-video { width: 100%; height: 100%; object-fit: cover; }
        .area-hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, rgba(15, 23, 42, 0.8) 0%, rgba(15, 23, 42, 0.65) 50%, rgba(15, 23, 42, 0.9) 100%);
          z-index: 1;
        }
        .area-hero-content {
          position: relative; z-index: 10; width: 100%; max-width: 1000px;
          padding: 72px 24px 72px; text-align: center;
          display: flex; flex-direction: column; align-items: center;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 8px 24px; border-radius: 100px; backdrop-filter: blur(8px);
          margin-bottom: 1.25rem;
        }
        .hero-badge-text { color: white; font-size: 0.95rem; font-weight: 700; letter-spacing: 0.5px; }
        .hero-title {
          margin: 0 0 1rem 0; line-height: 1.15; color: white;
          text-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }
        .title-line {
          font-size: clamp(1.25rem, 3.2vw, 2rem);
          font-weight: 900;
        }
        .title-accent {
          font-size: clamp(1.65rem, 4.2vw, 2.85rem);
          font-weight: 900;
        }
        .hero-subtitle {
          color: rgba(255, 255, 255, 0.92);
          font-size: clamp(1.05rem, 2vw, 1.2rem);
          max-width: 720px;
          margin: 0 0 1.35rem 0;
          line-height: 1.58;
          font-weight: 500;
          text-wrap: balance;
          text-shadow: 0 1px 2px rgba(0,0,0,0.65), 0 2px 16px rgba(0,0,0,0.45);
          opacity: 1;
        }
        .hero-primary-btn-link { text-decoration: none; }
        .hero-primary-btn {
          display: flex; align-items: center; justify-content: center; gap: 12px;
          background: ${colors.primaryGradient};
          padding: 18px 32px; border-radius: 100px; cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(25,197,139, 0.3);
        }
        .hero-primary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 40px rgba(25,197,139, 0.4);
        }
        .btn-arrow { color: white; font-size: 1.1rem; line-height: 1; }
        .btn-label { color: white; font-size: clamp(1.05rem, 2vw, 1.35rem); font-weight: 800; }
        .btn-free { text-decoration: underline; text-underline-offset: 3px; }
        .hero-wave-bottom { position: absolute; bottom: -1px; left: 0; right: 0; line-height: 0; z-index: 10; }
        .hero-wave-bottom svg { width: 100%; height: 60px; display: block; }

        @media (max-width: 768px) {
          .area-hero-section {
            min-height: 90svh;
            align-items: flex-start;
            padding-bottom: 6rem;
          }
          .area-hero-content {
            max-width: 100%;
            padding: 76px 16px 9rem;
            flex: 0 1 auto;
          }
          .hero-subtitle {
            font-size: 1rem;
            line-height: 1.55;
            padding: 0 2px;
            margin-bottom: 1.5rem;
          }
          .hero-badge { padding: 8px 16px; }
          .hero-badge-text { font-size: 0.8rem; }
          .hero-primary-btn { padding: 14px 20px; }
        }

        .animate-fade-in-up { opacity: 0; animation: bhamFadeInUp 0.8s ease forwards; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-150 { animation-delay: 0.15s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        @keyframes bhamFadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in-up {
            opacity: 1;
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </main>
  );
}
