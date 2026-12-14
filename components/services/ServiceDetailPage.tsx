import type { ReactNode } from 'react';
import HeroVideo from '@/components/media/HeroVideo';
import Head from 'next/head';
import { colors } from '@/constants/colors';
import Link from 'next/link';
import { ShieldCheck, PenTool, CheckCircle, Phone, AlertTriangle, ClipboardCheck, Route, LayoutGrid } from 'lucide-react';
import { ServiceDetail } from '@/constants/servicesData';
import SeoLinkify from '@/components/SeoLinkify';
import AreaServiceBlock from '@/components/areas/AreaServiceBlock';
import AreaFAQ from '@/components/areas/AreaFAQ';
import {
  AREA_FAQS,
  GUTTER_REPAIR_FAQS,
  UPVC_CLEANING_FAQS,
  ROOF_CLEANING_FAQS,
  GUTTER_INSPECTION_FAQS,
  ROOF_INSPECTION_FAQS,
  CONSERVATORY_CLEANING_FAQS,
  COMMERCIAL_GUTTER_CLEANING_FAQS,
  COMMERCIAL_ROOF_CLEANING_FAQS,
} from '@/components/areas/areaFaqData';
import AreaFacts from '@/components/areas/AreaFacts';
import AreaBlogSnippet from '@/components/areas/AreaBlogSnippet';
import AreaRecentWork from '@/components/areas/AreaRecentWork';
import { REAL_GUTTER_JOBS } from '@/constants/realGutterJobs';
import { LIVE_ROOF_JOBS } from '@/constants/realRoofJobs';
import { serviceAudienceContent } from '@/lib/serviceAudienceContent';
import AreaReviews from '@/components/areas/AreaReviews';
import AreaContactMap from '@/components/areas/AreaContactMap';
import AreaFeatures from '@/components/areas/AreaFeatures';
import SchemaMarkup from '@/components/seo/SchemaMarkup';


interface ServiceDetailPageProps {
  service: ServiceDetail;
}

const FOCUSED_SERVICE_IDS = new Set([
  'gutter-cleaning',
  'gutter-repairs',
  'upvc-cleaning',
  'roof-cleaning',
  'gutter-inspection',
  'roof-inspection',
  'conservatory',
  'commercial-gutter-cleaning',
  'commercial-roof-cleaning',
]);

function getServiceFaqs(serviceId: string) {
  const audience = serviceAudienceContent(serviceId);
  if (audience) return audience.faqs;
  if (serviceId === 'gutter-repairs') return GUTTER_REPAIR_FAQS;
  if (serviceId === 'upvc-cleaning') return UPVC_CLEANING_FAQS;
  if (serviceId === 'roof-cleaning') return ROOF_CLEANING_FAQS;
  if (serviceId === 'gutter-inspection') return GUTTER_INSPECTION_FAQS;
  if (serviceId === 'roof-inspection') return ROOF_INSPECTION_FAQS;
  if (serviceId === 'conservatory') return CONSERVATORY_CLEANING_FAQS;
  if (serviceId === 'commercial-gutter-cleaning') return COMMERCIAL_GUTTER_CLEANING_FAQS;
  if (serviceId === 'commercial-roof-cleaning') return COMMERCIAL_ROOF_CLEANING_FAQS;
  return AREA_FAQS;
}

function getServiceFaqCopy(serviceId: string) {
  const audience = serviceAudienceContent(serviceId);
  if (audience) return { title: audience.faqTitle, subtitle: audience.faqSubtitle };
  if (serviceId === 'gutter-repairs') {
    return {
      title: 'Gutter Repair Questions',
      subtitle: 'Find answers to the most common gutter repair questions.',
    };
  }
  if (serviceId === 'upvc-cleaning') {
    return {
      title: 'UPVC Cleaning Questions',
      subtitle: 'Find answers to the most common fascia, soffit, and UPVC cleaning questions.',
    };
  }
  if (serviceId === 'roof-cleaning') {
    return {
      title: 'Roof Cleaning Questions',
      subtitle: 'Find answers to the most common roof cleaning and moss removal questions.',
    };
  }
  if (serviceId === 'gutter-inspection') {
    return {
      title: 'Gutter Inspection Questions',
      subtitle: 'Find answers to the most common free gutter inspection questions.',
    };
  }
  if (serviceId === 'roof-inspection') {
    return {
      title: 'Roof Inspection Questions',
      subtitle: 'Find answers to the most common free roof inspection questions.',
    };
  }
  if (serviceId === 'conservatory') {
    return {
      title: 'Conservatory Cleaning Questions',
      subtitle: 'Find answers to the most common conservatory gutter and roof cleaning questions.',
    };
  }
  if (serviceId === 'commercial-gutter-cleaning') {
    return {
      title: 'Commercial Gutter Cleaning Questions',
      subtitle: 'Find answers to the most common commercial gutter maintenance questions.',
    };
  }
  if (serviceId === 'commercial-roof-cleaning') {
    return {
      title: 'Commercial Roof Cleaning Questions',
      subtitle: 'Find answers to the most common commercial roof cleaning questions.',
    };
  }
  return {
    title: 'Gutter General Questions',
    subtitle: 'Find answers to the most common gutter cleaning questions.',
  };
}

function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage' as const,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question' as const,
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer' as const,
        text: faq.answer,
      },
    })),
  };
}

const GUTTER_CLEANING_RELATED_LINKS = [
  { label: 'Gutter inspection', href: '/services/gutter-inspection/' },
  { label: 'Gutter repairs', href: '/services/gutter-repairs/' },
  { label: 'Roof cleaning', href: '/services/roof-cleaning/' },
  { label: 'UPVC & fascia cleaning', href: '/services/upvc-cleaning/' },
  { label: 'Commercial gutter cleaning', href: '/services/commercial-gutter-cleaning/' },
  { label: 'Hot wash cleaning', href: '/services/hot-wash-cleaning/' },
  { label: 'Downpipe unblocking', href: '/help/unblock/' },
  { label: 'Gutter cleaning prices', href: '/gutter-cleaning-prices/' },
  { label: 'Free quote', href: '/quote/' },
  { label: 'Gutter cleaning in Birmingham', href: '/gutter-cleaning-birmingham/' },
  { label: 'Gutter cleaning near me', href: '/gutter-cleaning-near-me/' },
  { label: 'Signs of blocked gutters', href: '/blog/signs-of-blocked-gutters-birmingham/' },
  { label: 'All services', href: '/services/' },
] as const;

const GUTTER_REPAIRS_RELATED_LINKS = [
  { label: 'Gutter cleaning', href: '/services/gutter-cleaning/' },
  { label: 'Gutter inspection', href: '/services/gutter-inspection/' },
  { label: 'Gutter installation', href: '/services/gutter-installation/' },
  { label: 'UPVC & fascia cleaning', href: '/services/upvc-cleaning/' },
  { label: 'Roof cleaning', href: '/services/roof-cleaning/' },
  { label: 'Repairs guide', href: '/blog/gutter-repairs-guide/' },
  { label: 'DIY repair risks', href: '/blog/diy-gutter-repair-dangers/' },
  { label: 'Gutter repairs Birmingham', href: '/gutter-repair-birmingham/' },
  { label: 'Gutter cleaning Birmingham', href: '/gutter-cleaning-birmingham/' },
  { label: 'Free quote', href: '/quote/' },
  { label: 'All services', href: '/services/' },
] as const;

const UPVC_CLEANING_RELATED_LINKS = [
  { label: 'Gutter cleaning', href: '/services/gutter-cleaning/' },
  { label: 'Gutter repairs', href: '/services/gutter-repairs/' },
  { label: 'Roof cleaning', href: '/services/roof-cleaning/' },
  { label: 'Hot wash cleaning', href: '/services/hot-wash-cleaning/' },
  { label: 'Conservatory cleaning', href: '/services/conservatory/' },
  { label: 'Fascias & soffits guide', href: '/blog/fascias-soffits-west-midlands/' },
  { label: 'Gutter cleaning Birmingham', href: '/gutter-cleaning-birmingham/' },
  { label: 'Free quote', href: '/quote/' },
  { label: 'All services', href: '/services/' },
] as const;

const ROOF_CLEANING_RELATED_LINKS = [
  { label: 'Gutter cleaning', href: '/services/gutter-cleaning/' },
  { label: 'Gutter inspection', href: '/services/gutter-inspection/' },
  { label: 'Gutter repairs', href: '/services/gutter-repairs/' },
  { label: 'UPVC cleaning', href: '/services/upvc-cleaning/' },
  { label: 'Roof inspection', href: '/services/roof-inspection/' },
  { label: 'Commercial roof cleaning', href: '/services/commercial-roof-cleaning/' },
  { label: 'Roof cleaning Birmingham', href: '/roof-cleaning-birmingham/' },
  { label: 'Moss removal guide', href: '/blog/roof-moss-kings-norton/' },
  { label: 'Free quote', href: '/quote/' },
  { label: 'All services', href: '/services/' },
] as const;

const GUTTER_INSPECTION_RELATED_LINKS = [
  { label: 'Gutter cleaning', href: '/services/gutter-cleaning/' },
  { label: 'Gutter repairs', href: '/services/gutter-repairs/' },
  { label: 'Roof inspection', href: '/services/roof-inspection/' },
  { label: 'Roof cleaning', href: '/services/roof-cleaning/' },
  { label: 'UPVC cleaning', href: '/services/upvc-cleaning/' },
  { label: 'Inspection guide', href: '/blog/birmingham-gutter-inspection/' },
  { label: 'Gutter cleaning Birmingham', href: '/gutter-cleaning-birmingham/' },
  { label: 'Free quote', href: '/quote/' },
  { label: 'All services', href: '/services/' },
] as const;

const ROOF_INSPECTION_RELATED_LINKS = [
  { label: 'Roof cleaning', href: '/services/roof-cleaning/' },
  { label: 'Gutter inspection', href: '/services/gutter-inspection/' },
  { label: 'Gutter cleaning', href: '/services/gutter-cleaning/' },
  { label: 'Gutter repairs', href: '/services/gutter-repairs/' },
  { label: 'UPVC cleaning', href: '/services/upvc-cleaning/' },
  { label: 'Roof cleaning Birmingham', href: '/roof-cleaning-birmingham/' },
  { label: 'Moss removal guide', href: '/blog/roof-moss-kings-norton/' },
  { label: 'Free quote', href: '/quote/' },
  { label: 'All services', href: '/services/' },
] as const;

const CONSERVATORY_RELATED_LINKS = [
  { label: 'Gutter cleaning', href: '/services/gutter-cleaning/' },
  { label: 'UPVC cleaning', href: '/services/upvc-cleaning/' },
  { label: 'Hot wash cleaning', href: '/services/hot-wash-cleaning/' },
  { label: 'Gutter repairs', href: '/services/gutter-repairs/' },
  { label: 'Roof cleaning', href: '/services/roof-cleaning/' },
  { label: 'Gutter inspection', href: '/services/gutter-inspection/' },
  { label: 'Gutter cleaning Birmingham', href: '/gutter-cleaning-birmingham/' },
  { label: 'Free quote', href: '/quote/' },
  { label: 'All services', href: '/services/' },
] as const;

const COMMERCIAL_GUTTER_RELATED_LINKS = [
  { label: 'Commercial roof cleaning', href: '/services/commercial-roof-cleaning/' },
  { label: 'Residential gutter cleaning', href: '/services/gutter-cleaning/' },
  { label: 'Gutter inspection', href: '/services/gutter-inspection/' },
  { label: 'Gutter repairs', href: '/services/gutter-repairs/' },
  { label: 'Warehouse case study', href: '/blog/warehouse-gutter-clearing/' },
  { label: 'Roof cleaning', href: '/services/roof-cleaning/' },
  { label: 'UPVC cleaning', href: '/services/upvc-cleaning/' },
  { label: 'Free quote', href: '/quote/' },
  { label: 'All services', href: '/services/' },
] as const;

const COMMERCIAL_ROOF_RELATED_LINKS = [
  { label: 'Commercial gutter cleaning', href: '/services/commercial-gutter-cleaning/' },
  { label: 'Gutter cleaning contracts', href: '/services/gutter-cleaning-contracts/' },
  { label: 'Residential roof cleaning', href: '/services/roof-cleaning/' },
  { label: 'Roof inspection', href: '/services/roof-inspection/' },
  { label: 'Gutter cleaning', href: '/services/gutter-cleaning/' },
  { label: 'Warehouse gutter clearing', href: '/blog/warehouse-gutter-clearing/' },
  { label: 'Warehouse box gutter case study', href: '/blog/warehouse-gutter-case-study/' },
  { label: 'Offices & schools guide', href: '/blog/offices-schools-gutter-cleaning/' },
  { label: 'Church & community halls', href: '/blog/church-hall-gutters/' },
  { label: 'Block management guide', href: '/blog/block-gutter-maintenance/' },
  { label: 'Roof cleaning Birmingham', href: '/roof-cleaning-birmingham/' },
  { label: 'UPVC cleaning', href: '/services/upvc-cleaning/' },
  { label: 'Free quote', href: '/quote/' },
  { label: 'All services', href: '/services/' },
] as const;

function ServiceText({ serviceId, text }: { serviceId: string; text: string }) {
  if (FOCUSED_SERVICE_IDS.has(serviceId)) {
    return <SeoLinkify text={text} />;
  }
  return <>{text}</>;
}

type TextSectionVariant = 'signs' | 'included' | 'process' | 'surfaces' | 'default';

function getTextSectionVariant(title: string): TextSectionVariant {
  if (
    title === 'Signs Your Gutters Need Repair' ||
    title === 'Signs Your UPVC Needs Cleaning' ||
    title === 'Signs Your Roof Needs Cleaning' ||
    title === 'Signs You Need a Gutter Inspection' ||
    title === 'Signs Your Roof Needs Inspection' ||
    title === 'Signs Your Conservatory Needs Cleaning' ||
    title === 'Signs Your Commercial Gutters Need Cleaning' ||
    title === 'Signs Your Commercial Roof Needs Cleaning'
  )
    return 'signs';
  if (
    title === "What's Included in Every Repair Visit" ||
    title === "What's Included in Every UPVC Clean" ||
    title === "What's Included in Every Roof Clean" ||
    title === "What's Included in Every Gutter Inspection" ||
    title === "What's Included in Every Roof Inspection" ||
    title === "What's Included in Every Conservatory Clean" ||
    title === "What's Included in Every Commercial Gutter Clean" ||
    title === "What's Included in Every Commercial Roof Clean"
  )
    return 'included';
  if (
    title === 'Our Gutter Repair Process' ||
    title === 'Our UPVC Cleaning Process' ||
    title === 'Our Roof Cleaning Process' ||
    title === 'Our Gutter Inspection Process' ||
    title === 'Our Roof Inspection Process' ||
    title === 'Our Conservatory Cleaning Process' ||
    title === 'Our Commercial Gutter Cleaning Process' ||
    title === 'Our Commercial Roof Cleaning Process'
  )
    return 'process';
  if (
    title === 'What We Clean' ||
    title === 'What We Treat' ||
    title === 'What We Inspect' ||
    title === 'What We Cover'
  )
    return 'surfaces';
  return 'default';
}

function TextOnlyServiceSection({
  serviceId,
  title,
  content,
  bulletPoints,
  relatedLinks,
  variant,
}: {
  serviceId: string;
  title: string;
  content: string;
  bulletPoints?: string[];
  relatedLinks?: ReactNode;
  variant: TextSectionVariant;
}) {
  const points = bulletPoints ?? [];

  if (variant === 'signs') {
    return (
      <section className="relative overflow-hidden py-20 md:py-24 px-4 bg-[#0f172a]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #19C58B 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#19C58B]/15 blur-3xl" aria-hidden />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 mb-6">
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300">Watch for these</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight max-w-3xl">{title}</h2>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mb-10">
            <ServiceText serviceId={serviceId} text={content} />
          </p>
          <ul className="grid sm:grid-cols-2 gap-4">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:border-[#19C58B]/40 hover:bg-white/[0.08]"
              >
                <CheckCircle className="h-5 w-5 mt-0.5 shrink-0 text-[#34e3b6]" />
                <span className="text-slate-200 leading-relaxed text-[15px]">
                  <ServiceText serviceId={serviceId} text={point} />
                </span>
              </li>
            ))}
          </ul>
          {relatedLinks}
        </div>
      </section>
    );
  }

  if (variant === 'included') {
    return (
      <section
        className="py-20 md:py-24 px-4"
        style={{ background: 'linear-gradient(160deg, #ecfdf5 0%, #f8fafc 45%, #ffffff 100%)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl border border-emerald-100/80 bg-white p-8 md:p-12 shadow-[0_24px_60px_-12px_rgba(25,197,139,0.18)]">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl" style={{ background: colors.primaryGradient }}>
                <ClipboardCheck className="h-5 w-5 text-white" />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: colors.primary }}>
                Included on every visit
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 leading-tight">{title}</h2>
            <p className="text-slate-600 text-lg leading-relaxed max-w-3xl mb-10">
              <ServiceText serviceId={serviceId} text={content} />
            </p>
            <ul className="grid sm:grid-cols-2 gap-4">
              {points.map((point, i) => (
                <li
                  key={point}
                  className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-5"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black text-white shadow-md"
                    style={{ background: colors.primaryGradient }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-slate-700 leading-relaxed pt-0.5">
                    <ServiceText serviceId={serviceId} text={point} />
                  </span>
                </li>
              ))}
            </ul>
            {relatedLinks}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'surfaces') {
    const surfacesEyebrow =
      title === 'What We Inspect'
        ? 'Areas we check'
        : title === 'What We Treat'
          ? 'Treatments we apply'
          : title === 'What We Cover'
            ? 'Properties we serve'
            : 'Surfaces we clean';

    return (
      <section
        className="py-20 md:py-24 px-4 border-y border-slate-200"
        style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #f8fafc 50%, #ffffff 100%)' }}
      >
        <div className="max-w-6xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-5">
            <LayoutGrid className="h-4 w-4" style={{ color: colors.primary }} />
            <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: colors.primary }}>
              {surfacesEyebrow}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 leading-tight">{title}</h2>
          <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto">
            <ServiceText serviceId={serviceId} text={content} />
          </p>
        </div>
        <ul className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 rounded-2xl border border-sky-100 bg-white p-5 shadow-sm text-left"
            >
              <CheckCircle className="h-5 w-5 mt-0.5 shrink-0" style={{ color: colors.primary }} />
              <span className="text-slate-700 leading-relaxed text-[15px] font-medium">
                <ServiceText serviceId={serviceId} text={point} />
              </span>
            </li>
          ))}
        </ul>
        {relatedLinks && <div className="max-w-5xl mx-auto mt-10">{relatedLinks}</div>}
      </section>
    );
  }

  if (variant === 'process') {
    return (
      <section className="py-20 md:py-24 px-4 bg-white border-y border-slate-100">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="h-px w-8 bg-slate-300" />
            <Route className="h-4 w-4" style={{ color: colors.primary }} />
            <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: colors.primary }}>
              Step by step
            </span>
            <span className="h-px w-8 bg-slate-300" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 leading-tight">{title}</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            <ServiceText serviceId={serviceId} text={content} />
          </p>
        </div>
        <ol className="max-w-2xl mx-auto relative">
          {points.map((point, i) => (
            <li key={point} className="relative flex gap-5 pb-10 last:pb-0">
              {i < points.length - 1 && (
                <span
                  className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-gradient-to-b from-[#19C58B] to-[#19C58B]/20"
                  aria-hidden
                />
              )}
              <span
                className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-black text-white shadow-lg ring-4 ring-white"
                style={{ background: colors.primaryGradient }}
              >
                {i + 1}
              </span>
              <p className="text-slate-700 leading-relaxed text-base md:text-lg pt-1.5">
                <ServiceText serviceId={serviceId} text={point} />
              </p>
            </li>
          ))}
        </ol>
        {relatedLinks && <div className="max-w-2xl mx-auto mt-10">{relatedLinks}</div>}
      </section>
    );
  }

  return (
    <section className="py-16 md:py-20 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 leading-tight">{title}</h2>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8">
          <ServiceText serviceId={serviceId} text={content} />
        </p>
        {points.length > 0 && (
          <ul className="grid sm:grid-cols-2 gap-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
                <CheckCircle className="w-5 h-5 mt-0.5 shrink-0" style={{ color: colors.primary }} />
                <span className="text-slate-700 leading-relaxed">
                  <ServiceText serviceId={serviceId} text={point} />
                </span>
              </li>
            ))}
          </ul>
        )}
        {relatedLinks}
      </div>
    </section>
  );
}

export default function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const whatsappQuestions = [
    `How much is ${service.name.toLowerCase()} for my property?`,
    'Can you help with my gutter problem?',
    'Do you have availability this week?',
    'Could I get a fast quote for my home?',
  ];
  const whatsappBaseUrl = 'https://wa.me/447421433910';
  const serviceFaqs = getServiceFaqs(service.id);
  const serviceFaqCopy = getServiceFaqCopy(service.id);

  return (
    <main className="bg-white service-page-wrapper">
      <SchemaMarkup
        id={`schema-service-${service.id}`}
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'LocalBusiness',
              '@id': 'https://wowgutters.co.uk/#business',
              name: 'WOW Gutters Ltd',
            },
            {
              '@type': 'Service',
              name: service.name,
              provider: {
                '@type': 'LocalBusiness',
                name: 'WOW Gutters Ltd',
                '@id': 'https://wowgutters.co.uk/#business',
              },
              areaServed: {
                '@type': 'State',
                name: 'West Midlands',
              },
              description: service.heroDescription,
              url: `https://wowgutters.co.uk/services/${service.id}`,
              serviceType: service.name,
              availableChannel: {
                '@type': 'ServiceChannel',
                serviceUrl: `https://wowgutters.co.uk/services/${service.id}`,
                servicePhone: {
                  '@type': 'ContactPoint',
                  telephone: '+447421433910',
                  contactType: 'customer service',
                },
              },
            },
            buildFaqSchema(serviceFaqs),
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
                  name: 'Services',
                  item: 'https://wowgutters.co.uk/services/',
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: service.name,
                  item: `https://wowgutters.co.uk/services/${service.id}`,
                },
              ],
            },
          ],
        }}
      />
      <Head>
        <title>Professional {service.name} | WOW Gutters Ltd</title>
        <meta name="description" content={`Professional ${service.name.toLowerCase()} with WOW Gutters Ltd. ${service.heroDescription.substring(0, 150)}...`} />
        <meta property="og:title" content={`${service.name} Services - WowGutters`} />
        <meta property="og:description" content={service.heroDescription.substring(0, 160)} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`https://wowgutters.co.uk/services/${service.id}`} />
      </Head>
      {/* Premium Hero Section */}
      <section className="service-hero-section">
        {/* Video Background */}
        <div className="hero-video-wrapper">
          {service.heroVideo && (
            <HeroVideo poster={service.heroImage} className="hero-video" />
          )}
          <div className="service-hero-overlay"></div>
        </div>

        <div className="service-hero-content">
          <div className="hero-badge animate-fade-in-up">
            <ShieldCheck className="w-4 h-4" style={{ color: colors.primary }} />
            <span className="hero-badge-text">Professional Service • Same-Day Booking</span>
          </div>

          <h1 className="hero-title animate-fade-in-up delay-100">
            {service.heroTitle}
          </h1>

          <p className="hero-subtitle animate-fade-in-up delay-200">
            {service.heroDescription}
          </p>

          <div className="hero-cta-row animate-fade-in-up delay-300">
            <Link href="/quote/" className="hero-primary-btn-link hero-primary-btn">
              <span className="btn-arrow">&#9658;</span>
              <span className="btn-label">
                Click For A <span className="btn-free">FREE</span> Quote
              </span>
            </Link>
          </div>
        </div>

        {/* Decorative Bottom Wave */}
        <div className="hero-wave-bottom">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,60 C480,0 960,0 1440,60 L1440,60 L0,60 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* Reviews straight after the hero, like the homepage (Nov 2026) */}
      <AreaReviews />

      {/* Intro & quote */}
      <section className="py-16 md:py-20 px-4 relative bg-gradient-to-b from-[#f8fafc] to-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start relative z-10">
          <div className="flex-1 text-[#0f172a]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: colors.primary }}>
              WOW Gutters Ltd
            </p>
            <h2 className="text-3xl md:text-4xl font-black mb-6 leading-tight text-slate-900">
              {service.id === 'gutter-cleaning'
                ? 'Get your free gutter cleaning quote'
                : service.id === 'gutter-repairs'
                  ? 'Get your free gutter repair quote'
                  : service.id === 'upvc-cleaning'
                    ? 'Get your free UPVC cleaning quote'
                    : service.id === 'roof-cleaning'
                      ? 'Get your free roof cleaning quote'
                      : service.id === 'gutter-inspection'
                        ? 'Get your free gutter inspection quote'
                        : service.id === 'roof-inspection'
                          ? 'Get your free roof inspection quote'
                          : service.id === 'conservatory'
                            ? 'Get your free conservatory cleaning quote'
                            : service.id === 'commercial-gutter-cleaning'
                              ? 'Get your commercial gutter cleaning quote'
                              : service.id === 'commercial-roof-cleaning'
                                ? 'Get your commercial roof cleaning quote'
                                : `${service.name} by WOW Gutters Ltd`}
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg mb-8">
              {FOCUSED_SERVICE_IDS.has(service.id) ? (
                <>
                  Same-day and next-day appointments where available. Call{' '}
                  <a
                    href={`tel:${service.ctaSection.phone.replace(/\s/g, '')}`}
                    className="font-semibold underline underline-offset-2"
                    style={{ color: colors.primaryText }}
                  >
                    {service.ctaSection.phone}
                  </a>{' '}
                  or complete the form — we will confirm your price before we start.
                </>
              ) : (
                <ServiceText serviceId={service.id} text={service.heroDescription} />
              )}
            </p>
            {service.id === 'gutter-cleaning' && (
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                Looking for local pricing and postcodes? See{' '}
                <Link href="/gutter-cleaning-birmingham/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter cleaning in Birmingham
                </Link>
                ,{' '}
                <Link href="/gutter-cleaning-near-me/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter cleaning near me
                </Link>
                , or browse our{' '}
                <Link href="/services/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  full services range
                </Link>
                .
              </p>
            )}
            {service.id === 'gutter-repairs' && (
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                Not sure if you need a repair or a clean? Read our{' '}
                <Link href="/blog/gutter-repairs-guide/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter repairs guide
                </Link>
                , book a{' '}
                <Link href="/services/gutter-inspection/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  free gutter inspection
                </Link>
                , or find{' '}
                <Link href="/gutter-repair-service-areas/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter repairs in your area
                </Link>
                . In Birmingham? See{' '}
                <Link href="/gutter-repair-birmingham/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter repairs in Birmingham
                </Link>
                .
              </p>
            )}
            {service.id === 'upvc-cleaning' && (
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                Read our{' '}
                <Link href="/blog/fascias-soffits-west-midlands/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  fascias and soffits guide
                </Link>
                , combine with{' '}
                <Link href="/services/gutter-cleaning/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter cleaning
                </Link>
                , or browse our{' '}
                <Link href="/services/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  full services range
                </Link>
                .
              </p>
            )}
            {service.id === 'roof-cleaning' && (
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                See{' '}
                <Link href="/roof-cleaning-birmingham/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  roof cleaning in Birmingham
                </Link>
                {' '}or{' '}
                <Link href="/roof-cleaning-loughborough/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  roof cleaning in Loughborough
                </Link>
                , combine with{' '}
                <Link href="/services/gutter-cleaning/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter cleaning
                </Link>
                , or browse our{' '}
                <Link href="/services/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  full services range
                </Link>
                .
              </p>
            )}
            {service.id === 'gutter-inspection' && (
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                Read our{' '}
                <Link href="/blog/birmingham-gutter-inspection/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter inspection guide
                </Link>
                , combine with{' '}
                <Link href="/services/gutter-cleaning/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter cleaning
                </Link>
                , or see{' '}
                <Link href="/gutter-cleaning-birmingham/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter cleaning in Birmingham
                </Link>
                .
              </p>
            )}
            {service.id === 'roof-inspection' && (
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                See{' '}
                <Link href="/roof-cleaning-birmingham/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  roof cleaning in Birmingham
                </Link>
                , book a{' '}
                <Link href="/services/gutter-inspection/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  free gutter inspection
                </Link>
                , or browse our{' '}
                <Link href="/services/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  full services range
                </Link>
                .
              </p>
            )}
            {service.id === 'conservatory' && (
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                Combine with{' '}
                <Link href="/services/gutter-cleaning/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  gutter cleaning
                </Link>
                , see{' '}
                <Link href="/services/hot-wash-cleaning/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  hot wash cleaning
                </Link>
                , or browse our{' '}
                <Link href="/services/upvc-cleaning/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  UPVC cleaning service
                </Link>
                .
              </p>
            )}
            {service.id === 'commercial-gutter-cleaning' && (
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                Read our{' '}
                <Link href="/blog/warehouse-gutter-clearing/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  Birmingham warehouse case study
                </Link>
                , see{' '}
                <Link href="/services/commercial-roof-cleaning/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  commercial roof cleaning
                </Link>
                , or browse{' '}
                <Link href="/services/gutter-cleaning/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  residential gutter cleaning
                </Link>
                .
              </p>
            )}
            {service.id === 'commercial-roof-cleaning' && (
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                Pair with{' '}
                <Link href="/services/commercial-gutter-cleaning/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  commercial gutter cleaning
                </Link>
                , see{' '}
                <Link href="/services/roof-cleaning/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  residential roof cleaning
                </Link>
                , or browse our{' '}
                <Link href="/services/" className="font-semibold underline underline-offset-2" style={{ color: colors.primaryText }}>
                  full services range
                </Link>
                .
              </p>
            )}
            <div className="p-6 rounded-xl bg-[#f1f5f9] border border-slate-200">
              <p className="text-slate-800 font-semibold flex items-center gap-3 text-lg mb-3">
                <Phone className="w-5 h-5 shrink-0" style={{ color: colors.primary }} />
                Call us directly
              </p>
              <a
                href={`tel:${service.ctaSection.phone.replace(/\s/g, '')}`}
                className="text-2xl md:text-3xl font-black tracking-wide text-slate-900"
              >
                {service.ctaSection.phone}
              </a>
            </div>
          </div>

          <div className="w-full lg:w-[440px] shrink-0">
            <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 text-center shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2" style={{ backgroundImage: colors.primaryGradient }} />
              <h3 className="text-3xl font-black text-gray-900 mb-3 leading-tight mt-4">
                Get Your FREE Quote
              </h3>
              <p className="text-gray-500 font-medium mb-8">
                Takes less than 60 seconds to complete
              </p>
              <Link href="/quote/" className="block w-full">
                <button type="button" className="w-full flex items-center justify-center gap-3 py-4 rounded-full text-white font-bold text-lg shadow-lg hover:opacity-95 transition-opacity" style={{ background: colors.primaryGradient }}>
                  Get Started <PenTool className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service content — one section per heading */}
      {service.sections.map((section, index) => {
        const imageOnRight = section.imagePosition !== 'left';
        const bgClass = index % 2 === 0 ? 'bg-white' : 'bg-slate-50';
        const hasImage = Boolean(section.image);

        const bulletList =
          section.bulletPoints && section.bulletPoints.length > 0 ? (
            <ul className="space-y-3">
              {section.bulletPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 mt-0.5 shrink-0" style={{ color: colors.primary }} />
                  <span className="text-slate-700 leading-relaxed">
                    <ServiceText serviceId={service.id} text={point} />
                  </span>
                </li>
              ))}
            </ul>
          ) : null;

        const relatedLinks =
          service.id === 'gutter-cleaning' && section.title === 'Gutter Cleaning & Related Services' ? (
            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Useful links</p>
              <ul className="flex flex-wrap gap-2">
                {GUTTER_CLEANING_RELATED_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-[#19C58B] hover:text-[#0f766e] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : service.id === 'gutter-repairs' && section.title === 'Gutter Repairs & Related Services' ? (
            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Useful links</p>
              <ul className="flex flex-wrap gap-2">
                {GUTTER_REPAIRS_RELATED_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-[#19C58B] hover:text-[#0f766e] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : service.id === 'upvc-cleaning' && section.title === 'Exterior UPVC Cleaning & Related Services' ? (
            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Useful links</p>
              <ul className="flex flex-wrap gap-2">
                {UPVC_CLEANING_RELATED_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-[#19C58B] hover:text-[#0f766e] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : service.id === 'roof-cleaning' && section.title === 'Roof Cleaning & Related Services' ? (
            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Useful links</p>
              <ul className="flex flex-wrap gap-2">
                {ROOF_CLEANING_RELATED_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-[#19C58B] hover:text-[#0f766e] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : service.id === 'gutter-inspection' && section.title === 'Gutter Inspection & Related Services' ? (
            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Useful links</p>
              <ul className="flex flex-wrap gap-2">
                {GUTTER_INSPECTION_RELATED_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-[#19C58B] hover:text-[#0f766e] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : service.id === 'roof-inspection' && section.title === 'Roof Inspection & Related Services' ? (
            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Useful links</p>
              <ul className="flex flex-wrap gap-2">
                {ROOF_INSPECTION_RELATED_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-[#19C58B] hover:text-[#0f766e] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : service.id === 'conservatory' && section.title === 'Conservatory Cleaning & Related Services' ? (
            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Useful links</p>
              <ul className="flex flex-wrap gap-2">
                {CONSERVATORY_RELATED_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-[#19C58B] hover:text-[#0f766e] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : service.id === 'commercial-gutter-cleaning' &&
            section.title === 'Commercial Gutter Cleaning & Related Services' ? (
            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Useful links</p>
              <ul className="flex flex-wrap gap-2">
                {COMMERCIAL_GUTTER_RELATED_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-[#19C58B] hover:text-[#0f766e] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : service.id === 'commercial-roof-cleaning' &&
            section.title === 'Commercial Roof Cleaning & Related Services' ? (
            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Useful links</p>
              <ul className="flex flex-wrap gap-2">
                {COMMERCIAL_ROOF_RELATED_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-[#19C58B] hover:text-[#0f766e] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null;

        if (!hasImage) {
          return (
            <TextOnlyServiceSection
              key={section.title}
              serviceId={service.id}
              title={section.title}
              content={section.content}
              bulletPoints={section.bulletPoints}
              relatedLinks={relatedLinks}
              variant={getTextSectionVariant(section.title)}
            />
          );
        }

        return (
          <section key={section.title} className={`py-16 md:py-20 px-4 ${bgClass}`}>
            <div className="max-w-7xl mx-auto">
              <div
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  !imageOnRight ? 'lg:[&>*:first-child]:order-1 lg:[&>*:last-child]:order-2' : ''
                }`}
              >
                {!imageOnRight && (
                  <div className="service-section-image rounded-2xl overflow-hidden shadow-xl border border-slate-100">
                    <img
                      src={section.image}
                      alt={section.imageAlt ?? section.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 leading-tight">
                    {section.title}
                  </h2>
                  <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-6">
                    <ServiceText serviceId={service.id} text={section.content} />
                  </p>
                  {bulletList}
                  {relatedLinks}
                </div>

                {imageOnRight && (
                  <div className="service-section-image rounded-2xl overflow-hidden shadow-xl border border-slate-100">
                    <img
                      src={section.image}
                      alt={section.imageAlt ?? section.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* Service Blocks */}
      <AreaServiceBlock
        title={service.ctaSection.title}
        descriptions={[service.ctaSection.description]}
        iconSrc={
          service.id === 'gutter-repairs'
            ? '/gutter-repair-icon.webp'
            : service.id === 'roof-cleaning'
              ? '/Roof-Cleaner.webp'
              : '/gutter-cleaning-icon.webp'
        }
        backgroundColor="bg-white"
        buttonText={service.ctaSection.buttonText}
        phoneNumber={service.ctaSection.phone}
      />

      {/* WhatsApp Section */}
      <section className="relative overflow-hidden border-t border-white/10 bg-gradient-to-r from-[#0b1634] via-[#0f2347] to-[#0b1f3f] py-20 px-4">
        <div className="pointer-events-none absolute -left-20 -bottom-12 h-72 w-[68%] -rotate-6 rounded-[40%] bg-[#19C58B]/30 blur-[1px]" />
        <div className="pointer-events-none absolute -right-8 -top-12 h-52 w-[45%] rotate-6 rounded-[35%] bg-[#2dd4bf]/24 blur-[1px]" />
        <div className="pointer-events-none absolute left-[28%] top-[28%] h-20 w-56 -rotate-12 rounded-[30%] bg-white/70" />
        <div className="pointer-events-none absolute right-[16%] bottom-[10%] h-16 w-48 rotate-12 rounded-[30%] bg-white/65" />

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-10 md:flex-row md:items-center md:justify-between">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-[#f8fafc] tracking-tight">
              Need a quick answer?
              <br />
              <span className="text-[#34e3b6]">Message us on WhatsApp</span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#dbe7ff]/88 max-w-xl">
              Fast replies from our team. Send one tap and we will help with quotes, repairs, and availability.
            </p>
          </div>

          <div className="w-full max-w-[560px] rounded-2xl border border-white/20 bg-[#f8fafc]/96 p-4 md:p-6 shadow-[0_18px_45px_rgba(4,12,32,0.45)]">
            <h3 className="mb-4 text-center text-3xl md:text-4xl font-black text-[#0f1e3d]">
              Ask us a question
            </h3>

            <div className="space-y-2">
              {whatsappQuestions.map((question, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 hover:bg-[#e6f9f1] transition-colors"
                >
                  <span className="text-[15px] md:text-base text-[#1c2a44] font-semibold">
                    "{question}"
                  </span>
                  <a
                    href={`${whatsappBaseUrl}?text=${encodeURIComponent(`Hi, ${question}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-md bg-[#19C58B] px-4 py-1.5 text-base font-black text-white hover:bg-[#0fb272] transition-colors inline-flex items-center gap-1.5 shadow-[0_6px_14px_rgba(22,199,132,0.35)]"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 32 32"
                      aria-hidden="true"
                      fill="currentColor"
                    >
                      <path d="M19.11 17.21c-.28-.14-1.64-.81-1.89-.91-.25-.09-.43-.14-.61.14-.19.28-.71.91-.88 1.09-.16.19-.33.21-.61.07-.28-.14-1.2-.44-2.28-1.4-.84-.75-1.4-1.67-1.57-1.95-.16-.28-.02-.43.12-.57.12-.12.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47l-.52-.01c-.19 0-.49.07-.75.35s-.98.95-.98 2.33 1 2.71 1.14 2.89c.14.19 1.97 3 4.78 4.2.67.29 1.2.46 1.61.59.68.22 1.3.19 1.79.12.55-.08 1.64-.67 1.87-1.32.23-.65.23-1.21.16-1.32-.06-.12-.24-.19-.52-.33z" />
                      <path d="M16.03 3.2C8.95 3.2 3.2 8.95 3.2 16.03c0 2.25.59 4.45 1.7 6.38L3 29l6.8-1.86a12.8 12.8 0 0 0 6.23 1.6h.01c7.08 0 12.83-5.75 12.83-12.83C28.87 8.95 23.12 3.2 16.03 3.2zm0 23.49h-.01a10.63 10.63 0 0 1-5.42-1.48l-.39-.23-4.03 1.1 1.08-3.93-.25-.41a10.61 10.61 0 0 1-1.63-5.69c0-5.89 4.79-10.68 10.68-10.68s10.68 4.79 10.68 10.68-4.79 10.64-10.71 10.64z" />
                    </svg>
                    Ask
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AreaFAQ
        faqs={serviceFaqs}
        title={serviceFaqCopy.title}
        subtitle={serviceFaqCopy.subtitle}
      />
      {/* Generic homeowner tabs (cost / near me) repeated on every service page — hidden where the page has its own audience content. */}
      {!FOCUSED_SERVICE_IDS.has(service.id) && !serviceAudienceContent(service.id) && <AreaFacts />}
      {!FOCUSED_SERVICE_IDS.has(service.id) && (
        <AreaBlogSnippet
          postIds={serviceAudienceContent(service.id)?.guides}
          locality={serviceAudienceContent(service.id) ? undefined : service.name}
        />
      )}
      {!FOCUSED_SERVICE_IDS.has(service.id) && (
        <AreaFeatures
          serviceLabel={service.name}
          featureSet={
            service.id === 'roof-cleaning'
              ? 'roof'
              : 'gutter'
          }
        />
      )}
      <AreaRecentWork
        jobs={service.id === 'gutter-cleaning' ? REAL_GUTTER_JOBS.slice(0, 3) : undefined}
        heading="How Our Gutter Cleaning Works – Real Job Photos"
        intro="From the ground, with a vacuum and a camera on the pole: here is what we find in gutters and what they look like when we leave."
      />
      <AreaRecentWork
        jobs={service.id === 'roof-cleaning' ? LIVE_ROOF_JOBS : undefined}
        heading="Our Roof Cleaning Team at Work – Real Job Photos"
        intro="Live photos from our own roof cleaning jobs: clay and concrete tiles, chimneys, and work from a cherry picker. No stock images."
      />
      <AreaRecentWork
        jobs={service.id === 'commercial-roof-cleaning' ? LIVE_ROOF_JOBS : undefined}
        heading="Our Roof Cleaning Method – Real Job Photos"
        intro="Photos from our own roof jobs. They show the same hand removal, soft wash and cherry-picker access we use on commercial buildings. No stock images."
      />
      <AreaContactMap />

      <style>{`
        .service-page-wrapper {
          overflow-x: hidden;
        }

        .service-section-image {
          width: 100%;
          aspect-ratio: 4 / 3;
          max-height: 420px;
        }

        .service-section-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        @media (max-width: 1023px) {
          .service-section-image {
            max-height: 320px;
          }
        }

        .service-hero-section {
          position: relative;
          min-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background-color: #0f172a;
        }

        .hero-video-wrapper {
          position: absolute;
          inset: 0;
          z-index: 1;
        }
        
        .hero-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .service-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(15, 23, 42, 0.8) 0%,
            rgba(15, 23, 42, 0.65) 50%,
            rgba(15, 23, 42, 0.9) 100%
          );
          z-index: 1;
        }

        .service-hero-content {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1000px;
          padding: 72px 24px 72px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 8px 24px;
          border-radius: 100px;
          backdrop-filter: blur(8px);
          margin-bottom: 2rem;
        }

        .hero-badge-text {
          color: white;
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .hero-title {
          margin: 0 0 1.5rem 0;
          font-size: clamp(2.25rem, 5vw, 3.75rem);
          font-weight: 900;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: white;
          text-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .title-prefix {
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 900;
        }
        
        .title-service {
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          font-weight: 900;
        }

        .title-secondary {
          display: block;
          font-size: clamp(2rem, 4.5vw, 4rem);
          font-weight: 900;
          margin-top: 0.5rem;
        }

        .hero-subtitle {
          color: rgba(255, 255, 255, 0.85);
          font-size: clamp(1.1rem, 2vw, 1.25rem);
          max-width: 700px;
          margin: 0 0 1.25rem 0;
          line-height: 1.6;
          font-weight: 500;
        }

        .hero-cta-row {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          max-width: 560px;
        }

        .hero-primary-btn-link {
          width: 100%;
          max-width: 560px;
          text-decoration: none;
        }

        .hero-primary-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: ${colors.primaryGradient};
          padding: 18px 32px;
          border-radius: 100px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(25,197,139, 0.3);
          position: relative;
        }

        .hero-primary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 40px rgba(25,197,139, 0.4);
          background: #14B27D;
        }

        .btn-arrow {
          color: white;
          font-size: 1.1rem;
          line-height: 1;
        }

        .btn-label {
          color: white;
          font-size: clamp(1.1rem, 2vw, 1.5rem);
          font-weight: 800;
        }

        .btn-free {
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .hero-wave-bottom {
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          line-height: 0;
          z-index: 10;
        }

        .hero-wave-bottom svg {
          width: 100%;
          height: 60px;
          display: block;
        }

        @media (max-width: 768px) {
          .service-hero-section {
            min-height: 90svh;
            align-items: flex-start;
          }

          .service-hero-content {
            max-width: 100%;
            padding: 76px 16px 120px;
          }

          .hero-badge {
            padding: 8px 16px;
            margin-bottom: 1.25rem;
          }

          .hero-badge-text {
            font-size: 0.8rem;
          }

          .title-prefix {
            font-size: clamp(1.9rem, 7.5vw, 2.4rem);
          }

          .title-service {
            font-size: clamp(2.3rem, 9vw, 3rem);
          }

          .title-secondary {
            font-size: clamp(1.9rem, 8vw, 2.7rem);
            margin-top: 0.3rem;
          }

          .hero-subtitle {
            font-size: 1rem;
            line-height: 1.45;
            margin: 0 0 1.05rem 0;
          }

          .hero-cta-row {
            max-width: 360px;
          }

          .hero-primary-btn {
            padding: 14px 20px;
          }

          .btn-label {
            font-size: 1.1rem;
          }
        }

        .animate-fade-in-up {
          opacity: 0;
          animation: fadeInUp 0.8s ease forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}
