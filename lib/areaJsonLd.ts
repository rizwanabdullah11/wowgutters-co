/**
 * Generate comprehensive JSON-LD schema for area pages
 * Includes: LocalBusiness, Service, FAQPage, BreadcrumbList, and Review
 */

import { buildReviewSchemaFields } from '@/lib/reviewSchema';
import { OPENING_HOURS_SCHEMA } from '@/lib/businessHours';

// Standard area FAQs used across all area pages
const AREA_FAQS = [
  {
    question: "How often should gutters be cleaned?",
    answer: "Gutters should be cleaned at least twice a year, typically in the spring and autumn. However, if you have overhanging trees or frequent storms, more frequent cleaning may be necessary.",
  },
  {
    question: "Why is gutter cleaning important?",
    answer: "Clogged gutters can lead to water damage, roof leaks, foundation issues, and even pest infestations. Regular cleaning helps prevent costly repairs.",
  },
  {
    question: "What are the signs that my gutters need cleaning?",
    answer: "Overflowing water, sagging gutters, visible plant growth, or water stains on your walls are all indicators your gutters are blocked.",
  },
  {
    question: "Can I clean my gutters myself?",
    answer: "While it's possible, professional gutter cleaning ensures thorough removal of debris, safe access to hard-to-reach areas, and early detection of damage.",
  },
  {
    question: "How much does gutter cleaning cost?",
    answer: "Costs vary based on the property size, gutter condition, and accessibility, but typical residential cleanings range from £100–£210.",
  }
];

export function getAreaPageJsonLd(areaSlug: string, areaName: string) {
  const pageUrl = `https://wowgutters.co.uk/gutter-cleaning-${areaSlug}/`;
  const businessId = 'https://wowgutters.co.uk/#business';
  const { aggregateRating, review } = buildReviewSchemaFields(businessId);
  
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HomeAndConstructionBusiness',
        '@id': businessId,
        name: 'WOW Gutters Ltd',
        description: `Professional gutter cleaning in ${areaName}. Ground-level vacuum, before & after photos, fully insured (£10m). Call 07421 433910.`,
        url: 'https://wowgutters.co.uk/',
        telephone: '+447421433910',
        email: 'support@wowgutters.co.uk',
        priceRange: '££',
        image: 'https://wowgutters.co.uk/assets/wow-gutter-logo2.png',
        logo: {
          '@type': 'ImageObject',
          url: 'https://wowgutters.co.uk/assets/wow-gutter-logo2.png',
        },
        address: {
          '@type': 'PostalAddress',
          // Real registered address (Google wants the same NAP on every page);
          // the area itself is described by areaServed below.
          streetAddress: 'Apt 11, 38 Ryland St',
          addressLocality: 'Birmingham',
          addressRegion: 'West Midlands',
          postalCode: 'B16 8DD',
          addressCountry: 'GB',
        },
        areaServed: [
          { '@type': 'City', name: areaName },
          { '@type': 'AdministrativeArea', name: 'West Midlands' },
        ],
        openingHoursSpecification: OPENING_HOURS_SCHEMA,
        aggregateRating,
        review,
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#gutter-cleaning-service`,
        name: `Gutter Cleaning ${areaName}`,
        serviceType: 'Gutter cleaning',
        description: `Professional gutter cleaning in ${areaName}. Ground-level vacuum, no ladders, up to 4 storeys, before & after photos, downpipes cleared, fully insured.`,
        provider: { '@id': 'https://wowgutters.co.uk/#business' },
        areaServed: { '@type': 'City', name: areaName },
        url: pageUrl,
      },
      {
        '@type': 'FAQPage',
        mainEntity: AREA_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://wowgutters.co.uk/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: `Gutter Cleaning ${areaName}`,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
