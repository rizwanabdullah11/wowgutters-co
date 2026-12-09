import { normalizeMetadata } from '@/lib/seo';
import type { Metadata } from 'next'
import type { CityGutterLandingData } from '@/constants/cityGutterLandingData'
import LocalBusinessSchema from '@/components/LocalBusinessSchema'
import CityGutterCleaningPage from '@/components/areas/CityGutterCleaningPage'

const URL_PATH = 'https://wowgutters.co.uk/gutter-cleaning-wolverhampton/'

const landingData: CityGutterLandingData = {
  slug: 'wolverhampton',
  city: 'Wolverhampton',
  titleTag: 'Gutter Cleaning Wolverhampton | From £100 | WOW Gutters Ltd',
  metaDescription:
    'Gutter cleaning in Wolverhampton from £100: Tettenhall villas, Penn semis, Wednesfield & Bilston homes. Cleared from the ground, photo proof. 07421 433910.',
  // Dec 8 2026: rewritten to the Walsall standard (real districts, house types, own FAQs).
  h1: 'Gutter Cleaning Wolverhampton — From Tettenhall Villas to Wednesfield Semis',
  heroIntro:
    'Wolverhampton changes a lot from west to east: big Victorian villas and tree-lined roads in Tettenhall, Compton and around West Park, interwar semis in Penn and Finchfield, and terraces and post-war estates in Bilston, Wednesfield and Low Hill. We clear all of them from the pavement or drive, with no ladder against your wall.',
  whyTitle: 'What Fills Wolverhampton Gutters — Area by Area',
  whyBody: [
    'On the west side — Tettenhall, Tettenhall Wood, Compton and the roads around West Park and the Tettenhall Road — many homes are large Victorian and Edwardian houses under mature trees. Leaves are the main problem from October to December, and these houses often have tall gables and long rear runs over extensions. The Smestow Valley side catches the wind, so leaves pile into the back gutters first.',
    'In the older streets closer to the centre — Whitmore Reans, Park Village, Blakenhall and Graiseley — terraces sit tight to the pavement with slate or old concrete-tile roofs. Here it is moss and roof grit, not leaves, that turns into a thick sludge and blocks the outlets. A vacuum that works from the street saves dealing with narrow entries and shared back yards.',
    'To the north and east — Bushbury, Low Hill, Fordhouses, Pendeford, Wednesfield, Ashmore Park and Bilston — there are many interwar council-built semis and 1960s–80s estates. Their uPVC gutters are now decades old: brackets loosen, joints drip and runs sag, so water sits at the low point and silts up. We clear the run, flush every downpipe and send photos that show exactly which joint or bracket needs attention.',
  ],
  guarantees: [
    'Tall Tettenhall and Compton houses cleared from the ground — nothing propped on the brickwork',
    'Terraces in Whitmore Reans and Blakenhall cleared from the pavement, front and back',
    'Every downpipe flushed, so water runs freely before we leave',
    'Photos of each gutter run, sent to your phone on the day',
    'Insured, and the price agreed before we start',
  ],
  standardsTitle: 'How We Work on Wolverhampton Homes',
  propertyTypesTitle: 'Wolverhampton Homes We Clean Most Often',
  propertyTypes: [
    {
      label: 'Victorian & Edwardian villas (Tettenhall, Compton, West Park)',
      detail: 'Tall gables, mature trees and long rear runs. An autumn clean once the leaves are down works best.',
    },
    {
      label: 'Terraces (Whitmore Reans, Blakenhall, Graiseley, Bilston)',
      detail: 'Moss and roof grit settle as sludge in narrow gutters. Cleared from the front, with rear runs reached over the roof where possible.',
    },
    {
      label: 'Interwar semis (Penn, Finchfield, Low Hill, Bushbury)',
      detail: 'Hipped roofs and bay fronts with gutters on three sides. We clear the bay roof too, which is often missed.',
    },
    {
      label: '1960s–80s estates (Pendeford, Ashmore Park, Wednesfield)',
      detail: 'Ageing uPVC with tired brackets. Your photos show any sagging sections or dripping joints so you can decide on repairs.',
    },
    {
      label: 'Flats, shops and offices (city centre, Chapel Ash, Dudley Road)',
      detail: 'Buildings up to four storeys cleared from street level, ideal for landlords and managing agents.',
    },
  ],
  areasTitle: 'Where We Work in Wolverhampton',
  areasInline:
    'WV1–WV2: City centre, Whitmore Reans, Blakenhall, Graiseley | WV3–WV4: Penn, Finchfield, Merry Hill, Goldthorn | WV6: Tettenhall, Compton, Perton | WV9–WV10: Pendeford, Fordhouses, Bushbury, Low Hill, Oxley | WV11: Wednesfield, Ashmore Park | WV12–WV14: Willenhall, Bilston, Coseley',
  faqsTitle: 'Wolverhampton Gutter Cleaning — Common Questions',
  faqIntro: 'What Wolverhampton customers usually ask before they book.',
  useOwnFaqs: true,
  faqs: [
    {
      question: 'What will gutter cleaning cost for my Wolverhampton house?',
      answer: 'A 2-bed terrace or semi is £100 and a 3-bed is £110, for the front and back gutters, downpipe flushing and photos. Larger houses in Tettenhall, Compton and Penn often go on our Premium Service from £200. You get the price before we book.',
    },
    {
      question: 'Do you cover Bilston, Wednesfield and Willenhall as well as the city?',
      answer: 'Yes. We work across the whole city and its edges — Tettenhall, Penn, Finchfield, Pendeford, Fordhouses, Bushbury, Wednesfield, Ashmore Park, Bilston, Willenhall and Coseley — at the same fixed prices.',
    },
    {
      question: 'My Tettenhall house is three storeys. Can you reach the top gutters?',
      answer: 'Yes. Our vacuum poles reach up to four storeys from the ground, so tall gables and top-floor gutters are cleared without ladders or scaffold.',
    },
    {
      question: 'My terrace in Whitmore Reans has no rear access. Can you still clean the back?',
      answer: 'On most two-storey terraces, yes. The poles reach over the roof from the front. If the back gutter cannot be reached safely, we tell you before we start and only charge for what we clean.',
    },
    {
      question: 'When is the best time to book near West Park or the Smestow Valley?',
      answer: 'Late November or early December, once most leaves have fallen. If you book earlier in the autumn, a second visit in spring is worth it for homes under big trees.',
    },
    {
      question: 'Can you fix sagging gutters and dripping joints too?',
      answer: 'Yes. Loose brackets, dripping joints and split lengths are common on older uPVC in Pendeford and Wednesfield. Repairs start from £30, are priced separately, and we only go ahead if you are happy.',
    },
  ],
  geo: { latitude: 52.5862, longitude: -2.1288 },
  internalLinks: [
    { label: 'Gutter cleaning Birmingham', href: '/gutter-cleaning-birmingham/' },
    { label: 'Gutter cleaning Walsall', href: '/gutter-cleaning-walsall/' },
    { label: 'Gutter cleaning Dudley', href: '/gutter-cleaning-dudley/' },
    { label: 'Gutter repairs', href: '/gutter-repairs/' },
    { label: 'Gutter cleaning prices', href: '/gutter-cleaning-prices/' },
  ],
  ctaHeading: 'Get Your Wolverhampton Gutters Cleared — Price Before You Book',
  priceTo: 210,
  priceIntro:
    'Wolverhampton prices are the same across the city: £100 for a 2-bed home and £110 for a 3-bed, with downpipe flushing and photos included. Large detached homes and awkward rooflines go on our Premium Service from £200. No VAT added and no call-out fee.',
  localSpotlight:
    'Typical Wolverhampton jobs: leaf clears on tall Victorian houses in Tettenhall and Compton, moss sludge cleared from terraces in Whitmore Reans and Blakenhall, and yearly visits to 1970s homes in Pendeford and Ashmore Park where old uPVC runs have started to sag.',
  spotlightTitle: 'Typical Jobs Around Wolverhampton',
  heroBadge: 'Wolverhampton, Tettenhall & Wednesfield • Fixed prices',
  whatsappIntro: 'In Wolverhampton? Send a WhatsApp with your road and a photo of the gutter — we will reply with the price and the next day we are in your part of the city.',
  nearbyAreas: ['Tettenhall', 'Compton', 'Penn', 'Finchfield', 'Pendeford', 'Fordhouses', 'Bushbury', 'Wednesfield', 'Bilston', 'Willenhall'],
  postcodes: ['WV1', 'WV2', 'WV3', 'WV4', 'WV5', 'WV6', 'WV7', 'WV8', 'WV9', 'WV10', 'WV11', 'WV12', 'WV13', 'WV14'],
}

export const metadata: Metadata = normalizeMetadata({
  title: landingData.titleTag,
  description: landingData.metaDescription,
  alternates: {
    canonical: URL_PATH,
    languages: {
      'en-GB': URL_PATH,
      'x-default': URL_PATH,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: landingData.titleTag,
    description: landingData.metaDescription,
    url: URL_PATH,
    type: 'website',
    locale: 'en_GB',
    siteName: 'WOW Gutters Ltd',
    images: [
      {
        url: 'https://wowgutters.co.uk/og/default.jpg',
        width: 1200,
        height: 630,
        alt: 'WOW Gutters Ltd - Gutter Cleaning Wolverhampton',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: landingData.titleTag,
    description: landingData.metaDescription,
    images: ['https://wowgutters.co.uk/og/default.jpg'],
  },
})

// The page shows its own FAQs (useOwnFaqs), so the schema uses the same ones.
const SCHEMA_FAQS = landingData.faqs

export default function WolverhamptonPage() {
  return (
    <>
      <LocalBusinessSchema
        city="Wolverhampton"
        url={URL_PATH}
        priceFrom={100}
        priceTo={210}
        nearbyAreas={landingData.nearbyAreas ?? []}
        geo={{ latitude: 52.5862, longitude: -2.1288 }}
        postcodes={['WV1', 'WV2', 'WV3', 'WV4', 'WV5', 'WV6', 'WV7', 'WV8', 'WV9', 'WV10', 'WV11', 'WV12', 'WV13', 'WV14']}
        faqs={SCHEMA_FAQS}
      />
      <CityGutterCleaningPage data={landingData} priceFrom={100} priceTo={210} />
    </>
  )
}
