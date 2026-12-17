'use client';
import HeroVideo from '@/components/media/HeroVideo';

import { useEffect, useRef } from 'react';
import { colors } from '@/constants/colors';
import PricingCard from '@/components/pricing/PricingCard';
import { PoundSterling, CheckCircle, Phone, TrendingDown, Shield } from 'lucide-react';
import Link from 'next/link';
import { GUTTER_PRICING, formatGbp } from '@/constants/gutterPricing';

import LatestReviewsStrip from '@/components/sections/LatestReviewsStrip';
const PRICE_AREAS = [
  { label: 'Solihull gutter cleaning', href: '/gutter-cleaning-solihull/' },
  { label: 'Walsall', href: '/gutter-cleaning-walsall/' },
  { label: 'Dudley', href: '/gutter-cleaning-dudley/' },
  { label: 'Wolverhampton', href: '/gutter-cleaning-wolverhampton/' },
  { label: 'Coventry', href: '/gutter-cleaning-coventry/' },
];

export default function GutterCleaningPrices() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch((error) => {
        console.log('Video autoplay failed:', error);
      });
    }
  }, []);

  // Quote buttons use data-static-quote-open (wow-cta-dialog-init.js) for static-host reliability.
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://wowgutters.co.uk/pricing/#service',
          name: 'Gutter, Roof & Fascia Cleaning Prices',
          serviceType: 'Gutter cleaning',
          description: 'Gutter cleaning prices across the West Midlands.',
          provider: {
            '@type': 'HomeAndConstructionBusiness',
            name: 'WOW Gutters Ltd',
            telephone: '+447421433910',
          },
          areaServed: {
            '@type': 'City',
            name: 'West Midlands',
          },
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'GBP',
            lowPrice: '100',
            highPrice: '500',
            offerCount: '8',
          },
        },
        {
          '@type': 'HomeAndConstructionBusiness',
          '@id': 'https://wowgutters.co.uk/#business',
          name: 'WOW Gutters Ltd',
          url: 'https://wowgutters.co.uk/',
          telephone: '+447421433910',
          priceRange: '££',
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 52.4760288,
            longitude: -1.91898,
          },
        },
      ],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <main className="bg-white">
      {/* Hero Section with Video Background */}
      <section className="relative overflow-hidden bg-slate-900 py-24 px-4 min-h-[460px] flex items-center justify-center">
        {/* Video Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <HeroVideo className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/70 to-slate-950/90 z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6">
            <PoundSterling className="w-5 h-5" style={{ color: colors.primary }} />
            <span className="text-white font-semibold text-sm">Transparent Pricing</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
            Gutter Cleaning <span style={{ color: colors.primary }}>Prices</span>{' '}in Birmingham &amp; the West Midlands
          </h1>
          
          <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
            Transparent pricing for professional gutter cleaning services. No hidden fees, just honest quotes.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/quote/" className="inline-flex items-center gap-2 bg-[#19C58B] hover:bg-[#14B27D] text-white px-8 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-xl">
              Get Free Quote
            </Link>
            <a href="tel:07421433910" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/40 text-white px-8 py-4 rounded-full font-bold transition-all hover:bg-white hover:text-slate-900">
              <Phone className="w-5 h-5 text-emerald-400" /> Call Us: 07421 433910
            </a>
          </div>
        </div>

        {/* Wave Bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-20 line-height-0">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-12 block">
            <path d="M0,60 C480,0 960,0 1440,60 L1440,60 L0,60 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* Dec 11 2026: newest 3 reviews straight after the hero, on every page. */}
      <LatestReviewsStrip />

      {/* Pricing Cards */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              Choose Your <span style={{ color: colors.primary }}>Service</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional gutter cleaning packages tailored to your needs
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4 mb-16">
            <PricingCard
              title="2 Bedroom Clean"
              price={formatGbp(GUTTER_PRICING.twoBedroom)}
              priceSubtext="2 bedroom — fixed price"
              color="blue"
              features={[
                'Full gutter vacuum clean',
                'Downpipe flow check',
                'Before & after photos',
                'Up to 2 bedrooms',
                'Reach up to 4 storeys (40ft)',
              ]}
            />

            <PricingCard
              title="3 Bedroom Clean"
              price={formatGbp(GUTTER_PRICING.threeBedroom)}
              priceSubtext="3 bedroom — fixed price"
              color="orange"
              popular={true}
              features={[
                'Full gutter vacuum clean',
                'Downpipe flow check',
                'Before & after photos',
                'Up to 3 bedrooms',
                'Reach up to 4 storeys (40ft)',
              ]}
            />

            <PricingCard
              title="Premium Service"
              price={formatGbp(GUTTER_PRICING.premium)}
              priceSubtext="Starting from"
              color="green"
              features={[
                'Complete gutter cleaning',
                'Downpipe clearing',
                'Full inspection report',
                'Before/after photos',
                'Priority scheduling',
                'All property sizes, up to 4 storeys',
              ]}
            />

            <PricingCard
              title="Commercial"
              price="Custom"
              priceSubtext="Contact for quote"
              color="purple"
              features={[
                'Tailored solutions',
                'Regular maintenance plans',
                'Priority service',
                'Dedicated account manager',
                'Multi-property discounts',
                'Flexible scheduling',
              ]}
              buttonText="Contact Us"
            />
          </div>

          <div className="mb-4 text-center">
            <p className="text-lg text-gray-600">
              Larger properties?{' '}
              <Link href="/gutter-cleaning-calculator/" className="font-bold" style={{ color: colors.primary }}>
                Use our calculator
              </Link>{' '}
              for 4+ bedroom and custom quotes
            </p>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 px-4" style={{ backgroundColor: colors.lightGray }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              Additional <span style={{ color: colors.primary }}>Services</span>
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive solutions for all your gutter needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1" style={{ borderColor: colors.cta }}>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Roof Cleaning &amp; Moss Removal</h3>
              <p className="text-3xl font-black mb-2" style={{ color: colors.primary }}>From £500</p>
              <p className="text-gray-600 mb-4">Soft-wash moss removal, biocide treatment &amp; full gutter clear</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Safe low-pressure scrape (no tile damage)
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Deep biocide treatment kills spores for years
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Complete gutter clearance included
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1" style={{ borderColor: colors.cta }}>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Conservatory Gutter Cleaning</h3>
              <p className="text-3xl font-black mb-2" style={{ color: colors.primary }}>From £50</p>
              <p className="text-gray-600 mb-4">Specialist conservatory roofline and gutter clearance</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  High-reach pole clearance
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Downpipe flush &amp; check
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Safe on glass &amp; polycarbonate
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1" style={{ borderColor: colors.cta }}>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Fascia &amp; Soffit Cleaning</h3>
              <p className="text-3xl font-black mb-2" style={{ color: colors.primary }}>
                {formatGbp(GUTTER_PRICING.fasciaAndSoffit)}
              </p>
              <p className="text-gray-600 mb-4">Complete exterior uPVC wash &amp; stain removal</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Deep exterior wash
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Stain &amp; grime removal
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Protective shine finish
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1" style={{ borderColor: colors.cta }}>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Gutter Repairs</h3>
              <p className="text-3xl font-black mb-2" style={{ color: colors.primary }}>From £30</p>
              <p className="text-gray-600 mb-4">Minor repairs and joint replacements</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Leak &amp; crack repairs
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Joint sealing &amp; unions
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Bracket replacement
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1" style={{ borderColor: colors.cta }}>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Gutter Installation</h3>
              <p className="text-3xl font-black mb-2" style={{ color: colors.primary }}>
                {formatGbp(GUTTER_PRICING.installation)}
              </p>
              <p className="text-gray-600 mb-4">Professional supply and installation</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Complete replacement
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Quality uPVC materials
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5" style={{ color: colors.primary }} />
                  Fully insured installation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Factors Affecting Price */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-2xl p-12 border border-gray-100">
            <h3 className="text-4xl font-black text-center mb-12 text-gray-900">
              Factors Affecting <span style={{ color: colors.primary }}>Price</span>
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white font-black text-xl" style={{ background: colors.primaryGradient }}>
                  1
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-gray-900">Property Size & Height</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Larger properties and multi-story buildings require more time and specialized equipment
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white font-black text-xl" style={{ background: colors.primaryGradient }}>
                  2
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-gray-900">Gutter Length & Accessibility</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Hard-to-reach areas may require specialized equipment and additional safety measures
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white font-black text-xl" style={{ background: colors.primaryGradient }}>
                  3
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-gray-900">Level of Blockage</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Heavily blocked gutters require additional cleaning time and may need repairs
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white font-black text-xl" style={{ background: colors.primaryGradient }}>
                  4
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-gray-900">Additional Services</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Repairs, gutter guards, or extra cleaning services will affect the final price
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Property Cost Breakdown */}
      <section className="py-20 px-4 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">Fixed &amp; Transparent Rates</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mt-2">
              Average Gutter Cleaning Costs by <span style={{ color: colors.primary }}>Property Type</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              We believe in upfront, transparent pricing with no hidden travel fees across the West Midlands. Every job includes high-reach vacuum clearance, downpipe unblocking, and full before/after photos.
            </p>
          </div>

          <div className="overflow-x-auto mb-16 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm sm:text-base">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 sm:p-5 font-bold">Property Type</th>
                  <th className="p-4 sm:p-5 font-bold">Gutter Run</th>
                  <th className="p-4 sm:p-5 font-bold">Price Range</th>
                  <th className="p-4 sm:p-5 font-bold">Estimated Time</th>
                  <th className="p-4 sm:p-5 font-bold">Key Inclusions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">2-Bed Terraced / Flat</td>
                  <td className="p-4 sm:p-5 text-slate-600">Front &amp; Rear (12–15m)</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700">£100 Fixed</td>
                  <td className="p-4 sm:p-5 text-slate-600">30–45 mins</td>
                  <td className="p-4 sm:p-5 text-slate-600">Vacuum clean, downpipe flow check, photos</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">3-Bed Semi-Detached</td>
                  <td className="p-4 sm:p-5 text-slate-600">Front, Side &amp; Rear (20–25m)</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700">£110 Fixed</td>
                  <td className="p-4 sm:p-5 text-slate-600">45–60 mins</td>
                  <td className="p-4 sm:p-5 text-slate-600">Full perimeter vacuum, swan-neck clear, report</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">4+ Bed Detached</td>
                  <td className="p-4 sm:p-5 text-slate-600">Full 360° Perimeter (30–40m)</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700">Premium from £200</td>
                  <td className="p-4 sm:p-5 text-slate-600">60–90 mins</td>
                  <td className="p-4 sm:p-5 text-slate-600">Complete clearance, all downpipes, photo proof</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Townhouse / 3-Storey</td>
                  <td className="p-4 sm:p-5 text-slate-600">High-Elevation Runs</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700">Free fixed quote</td>
                  <td className="p-4 sm:p-5 text-slate-600">60–75 mins</td>
                  <td className="p-4 sm:p-5 text-slate-600">Up to 4 storeys (40ft) from the ground, no scaffolding needed</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Commercial Unit / Block</td>
                  <td className="p-4 sm:p-5 text-slate-600">Custom Box / Deep Gutters</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700">Bespoke Quote</td>
                  <td className="p-4 sm:p-5 text-slate-600">Flexible</td>
                  <td className="p-4 sm:p-5 text-slate-600">RAMS supplied, scheduled maintenance plans</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Roof Cleaning &amp; Moss Removal</td>
                  <td className="p-4 sm:p-5 text-slate-600">Whole Roof Slopes + Gutters</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700">Starting from £500</td>
                  <td className="p-4 sm:p-5 text-slate-600">Half / Full Day</td>
                  <td className="p-4 sm:p-5 text-slate-600">Soft-wash moss scrape, biocide application, full gutter clearance &amp; photos</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Conservatory Gutter Clean</td>
                  <td className="p-4 sm:p-5 text-slate-600">Conservatory Roofline</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700">£50 Fixed</td>
                  <td className="p-4 sm:p-5 text-slate-600">20–30 mins</td>
                  <td className="p-4 sm:p-5 text-slate-600">Specialist pole clearing, downpipe check, photo verification</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Dec 12 2026: same fixed prices in every town; Solihull is the priority area. */}
          <p className="text-center text-lg text-slate-600 leading-relaxed">
            The same fixed prices apply across the West Midlands:{' '}
            {PRICE_AREAS.map((a, i) => (
              <span key={a.href}>
                {i > 0 ? ' · ' : ''}
                <Link href={a.href} className="font-bold text-emerald-700 underline underline-offset-2">
                  {a.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#0b1634] via-[#0f2347] to-[#0b1f3f] text-white relative overflow-hidden">
        <div className="pointer-events-none absolute -left-20 -bottom-12 h-72 w-[68%] -rotate-6 rounded-[40%] bg-[#19C58B]/20 blur-[100px]" />
        <div className="pointer-events-none absolute -right-8 -top-12 h-52 w-[45%] rotate-6 rounded-[35%] bg-[#2dd4bf]/15 blur-[100px]" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <TrendingDown className="w-16 h-16 mx-auto mb-6" style={{ color: colors.primary }} />
          <h3 className="text-4xl md:text-5xl font-black mb-4">
            Special Offers <span style={{ color: colors.primary }}>Available</span>
          </h3>
          <p className="text-xl text-white/80 mb-8">
            Ask about our OAP and Neighbourhood Discounts to save even more on your booking.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <Link href="/quote/" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-xl text-white" style={{ background: colors.primaryGradient }}>
              Get Free Quote
            </Link>
            <Link href="/oap-discount/" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold transition-all hover:bg-white hover:text-[#19C58B]">
              View Discounts
            </Link>
          </div>

          <div className="flex items-center justify-center gap-2 text-white/80">
            <Shield className="w-5 h-5 text-emerald-400" />
            <span>Full water flow testing &amp; photographic proof on every job</span>
          </div>
        </div>
      </section>
    </main>
  );
}
