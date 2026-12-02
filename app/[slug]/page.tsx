import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ClientRedirect from '@/components/ClientRedirect';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import BirminghamGutterCleaningPage from '@/components/areas/BirminghamGutterCleaningPage';
import { buildCitySchemaFaqs } from '@/lib/cityFaqs';
import {
  renderCityLanding,
  renderGeneratedAreaLanding,
  renderSuburbLanding,
} from '@/components/areas/CityGutterCleaningRoutes';
import {
  renderBirminghamRoofLanding,
  renderRoofCityLanding,
  renderRoofGeneratedAreaLanding,
  renderRoofSuburbLanding,
} from '@/components/areas/CityRoofCleaningRoutes';
import {
  renderBirminghamRepairLanding,
  renderRepairCityLanding,
  renderRepairGeneratedAreaLanding,
  renderRepairSuburbLanding,
} from '@/components/areas/CityRepairRoutes';
import {
  renderBirminghamInstallationLanding,
  renderInstallationCityLanding,
  renderInstallationGeneratedAreaLanding,
  renderInstallationSuburbLanding,
} from '@/components/areas/CityInstallationRoutes';
import { getSuburbPageForSlug } from '@/lib/suburbPageData';
import { getAreaData } from '@/lib/getAreaData';
import { CITY_GUTTER_LANDINGS } from '@/constants/cityGutterLandingData';
import { buildAreaLandingFromSlug } from '@/lib/buildAreaLandingFromCity';
import { getRoofCityLanding, getRoofGeneratedLanding, getRoofSuburbLanding } from '@/lib/roofAreaContent';
import { getRepairCityLanding, getRepairGeneratedLanding, getRepairSuburbLanding } from '@/lib/repairAreaContent';
import { getInstallationCityLanding, getInstallationGeneratedLanding, getInstallationSuburbLanding } from '@/lib/installationAreaContent';
import { AREA_SLUGS, areaPath, roofAreaPath, repairAreaPath, installationAreaPath } from '@/lib/areaSlugs';
import { buildMetadata } from '@/lib/seo';
import { getKeywordPage, getAllKeywordSlugs } from '@/lib/keywordPages';
import KeywordLandingPage from '@/components/KeywordLandingPage';
import PriorityLinks from '@/components/seo/PriorityLinks';
import { renderLeicestershireLanding } from '@/components/areas/LeicestershireRoutes';
import { allLeicsPageSlugs, buildLeicsLanding, leicsPageFromSlug, leicsPath } from '@/lib/leicestershirePages';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const GUTTER_PREFIX = 'gutter-cleaning-';
const ROOF_PREFIX = 'roof-cleaning-';
const REPAIR_PREFIX = 'gutter-repair-';
const INSTALLATION_PREFIX = 'gutter-installation-';
const slugSet = new Set(AREA_SLUGS);

const COMMON_TYPOS: Record<string, string> = {
  'gutter-cleaning-sevices': '/gutter-cleaning-services/',
};

const KEYWORD_SLUGS = new Set(getAllKeywordSlugs());

function getGutterAreaSlug(slug: string): string | null {
  if (!slug.startsWith(GUTTER_PREFIX)) return null;
  const areaSlug = slug.slice(GUTTER_PREFIX.length);
  return slugSet.has(areaSlug) ? areaSlug : null;
}

function getRoofAreaSlug(slug: string): string | null {
  if (!slug.startsWith(ROOF_PREFIX)) return null;
  const areaSlug = slug.slice(ROOF_PREFIX.length);
  return slugSet.has(areaSlug) ? areaSlug : null;
}

function getRepairAreaSlug(slug: string): string | null {
  if (!slug.startsWith(REPAIR_PREFIX)) return null;
  const areaSlug = slug.slice(REPAIR_PREFIX.length);
  return slugSet.has(areaSlug) ? areaSlug : null;
}

function getInstallationAreaSlug(slug: string): string | null {
  if (!slug.startsWith(INSTALLATION_PREFIX)) return null;
  const areaSlug = slug.slice(INSTALLATION_PREFIX.length);
  return slugSet.has(areaSlug) ? areaSlug : null;
}

function formatAreaName(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function getKeywordSlug(slug: string): string | null {
  return KEYWORD_SLUGS.has(slug) ? slug : null;
}

export async function generateStaticParams() {
  return [
    ...AREA_SLUGS.map((slug) => ({ slug: `${GUTTER_PREFIX}${slug}` })),
    ...AREA_SLUGS.map((slug) => ({ slug: `${ROOF_PREFIX}${slug}` })),
    ...AREA_SLUGS.map((slug) => ({ slug: `${REPAIR_PREFIX}${slug}` })),
    ...AREA_SLUGS.map((slug) => ({ slug: `${INSTALLATION_PREFIX}${slug}` })),
    ...Object.keys(COMMON_TYPOS).map((slug) => ({ slug })),
    ...getAllKeywordSlugs().map((slug) => ({ slug })),
    // Nov 2026: Leicestershire gutter + roof cleaning town pages (lib/leicestershireTowns.ts)
    ...allLeicsPageSlugs().map((slug) => ({ slug })),
  ];
}

function buildGutterMetadata(areaSlug: string): Metadata {
  const areaName = formatAreaName(areaSlug);

  if (areaSlug === 'birmingham') {
    return buildMetadata({
      // Dec 1 2026 (Option A): the homepage targets "gutter cleaning birmingham"; this page covers
      // Birmingham districts & postcodes so the two pages stop competing (lib/birminghamFocus.ts).
      absoluteTitle: 'Birmingham Gutter Cleaning by Area & Postcode | WOW Gutters Ltd',
      description:
        'Every Birmingham district and B postcode we cover, local prices from £100 and real before & after jobs. Ground-level vacuum, fully insured. Call 07421 433910.',
      canonicalPath: areaPath(areaSlug),
      ogImagePath: '/og/birmingham.jpg',
    });
  }

  const cityLanding = CITY_GUTTER_LANDINGS[areaSlug];
  if (cityLanding) {
    return buildMetadata({
      absoluteTitle: cityLanding.titleTag,
      description: cityLanding.metaDescription,
      canonicalPath: areaPath(areaSlug),
      ogImagePath: `/og/${areaSlug}.jpg`,
      // Nov 2026: keep the price / "No Ladders" hooks on these town titles instead of cutting them.
      keepTitleSegments: areaSlug === 'walsall' || areaSlug === 'solihull',
    });
  }

  const suburb = getSuburbPageForSlug(areaSlug);
  if (suburb) {
    const areaInfo = getAreaData(areaSlug);
    const pc = areaInfo?.postcodes?.[0] ? ` (${areaInfo.postcodes[0]})` : '';
    const description = `Gutter cleaning in ${suburb.city}${pc} from £100. Ground-level vacuum – no ladders, up to 4 storeys, before & after photos. Fully insured. Call 07421 433910.`;
    return buildMetadata({
      absoluteTitle: `${suburb.heroTitleLine1} | WOW Gutters Ltd`,
      description,
      canonicalPath: areaPath(areaSlug),
      ogImagePath: `/og/${areaSlug}.jpg`,
    });
  }

  const generated = buildAreaLandingFromSlug(areaSlug);
  if (generated) {
    return buildMetadata({
      absoluteTitle: generated.titleTag,
      description: generated.metaDescription,
      canonicalPath: areaPath(areaSlug),
      ogImagePath: `/og/${areaSlug}.jpg`,
    });
  }

  return buildMetadata({
    title: `Gutter Cleaning ${areaName}`,
    description: `Professional gutter cleaning, repairs and inspections in ${areaName}. Fixed quotes from £100. Call WOW Gutters Ltd: 07421 433910.`,
    canonicalPath: areaPath(areaSlug),
    ogImagePath: `/og/${areaSlug}.jpg`,
  });
}

function buildRoofMetadata(areaSlug: string): Metadata {
  const areaName = formatAreaName(areaSlug);
  const roofCity = getRoofCityLanding(areaSlug);
  const roofSuburb = getRoofSuburbLanding(areaSlug);

  if (areaSlug === 'birmingham') {
    return buildMetadata({
      absoluteTitle: 'Roof Cleaning Birmingham | Professional Moss Removal | WOW Gutters Ltd',
      description:
        'Professional roof cleaning in Birmingham from £500. Soft-wash moss removal, biocide treatment, before & after photos. Fully insured. Call WOW Gutters Ltd: 07421 433910.',
      canonicalPath: roofAreaPath(areaSlug),
      ogImagePath: '/roof-cleaning.JPG',
    });
  }

  if (roofCity) {
    return buildMetadata({
      absoluteTitle: roofCity.titleTag,
      description: roofCity.metaDescription,
      canonicalPath: roofAreaPath(areaSlug),
      ogImagePath: '/roof-cleaning.JPG',
    });
  }

  if (roofSuburb) {
    const intro = roofSuburb.whyParagraphs[0] ?? '';
    const description =
      intro.length > 155 ? `${intro.slice(0, 152).trim()}…` : intro ||
      `Professional roof cleaning in ${roofSuburb.city}. Moss removal, biocide treatment, before & after photos. Call 07421 433910.`;
    return buildMetadata({
      absoluteTitle: `${roofSuburb.heroTitleLine1} | WOW Gutters Ltd`,
      description,
      canonicalPath: roofAreaPath(areaSlug),
      ogImagePath: '/roof-cleaning.JPG',
    });
  }

  const roofGenerated = getRoofGeneratedLanding(areaSlug);
  if (roofGenerated) {
    return buildMetadata({
      absoluteTitle: roofGenerated.titleTag,
      description: roofGenerated.metaDescription,
      canonicalPath: roofAreaPath(areaSlug),
      ogImagePath: '/roof-cleaning.JPG',
    });
  }

  return buildMetadata({
    title: `Roof Cleaning ${areaName}`,
    description: `Professional roof cleaning and moss removal in ${areaName}. Soft-wash methods from £500. Call WOW Gutters Ltd: 07421 433910.`,
    canonicalPath: roofAreaPath(areaSlug),
    ogImagePath: '/roof-cleaning.JPG',
  });
}

function buildRepairMetadata(areaSlug: string): Metadata {
  const areaName = formatAreaName(areaSlug);

  if (areaSlug === 'birmingham') {
    return buildMetadata({
      absoluteTitle: 'Gutter Repairs Birmingham | Leaks, Sagging & Broken Gutters Fixed | WOW Gutters Ltd',
      description:
        'Expert gutter repairs in Birmingham. Leaking joints, sagging runs, cracked sections, broken brackets — diagnosed and fixed with full flow testing. Call WOW Gutters Ltd: 07421 433910.',
      canonicalPath: repairAreaPath(areaSlug),
      ogImagePath: '/og/birmingham.jpg',
    });
  }

  const cityLanding = getRepairCityLanding(areaSlug);
  if (cityLanding) {
    return buildMetadata({
      absoluteTitle: cityLanding.titleTag,
      description: cityLanding.metaDescription,
      canonicalPath: repairAreaPath(areaSlug),
      ogImagePath: `/og/${areaSlug}.jpg`,
    });
  }

  const suburb = getRepairSuburbLanding(areaSlug);
  if (suburb) {
    const intro = suburb.whyParagraphs[0] ?? '';
    const description =
      intro.length > 155 ? `${intro.slice(0, 152).trim()}…` : intro ||
      `Expert gutter repairs in ${suburb.city}. Leaking joints, sagging runs — fixed with full flow testing. Call 07421 433910.`;
    return buildMetadata({
      absoluteTitle: `${suburb.heroTitleLine1} | WOW Gutters Ltd`,
      description,
      canonicalPath: repairAreaPath(areaSlug),
      ogImagePath: `/og/${areaSlug}.jpg`,
    });
  }

  const generated = getRepairGeneratedLanding(areaSlug);
  if (generated) {
    return buildMetadata({
      absoluteTitle: generated.titleTag,
      description: generated.metaDescription,
      canonicalPath: repairAreaPath(areaSlug),
      ogImagePath: `/og/${areaSlug}.jpg`,
    });
  }

  return buildMetadata({
    title: `Gutter Repairs ${areaName}`,
    description: `Expert gutter repairs in ${areaName}. Leaking joints, sagging runs, cracked sections — fixed with full flow testing. Call WOW Gutters Ltd: 07421 433910.`,
    canonicalPath: repairAreaPath(areaSlug),
    ogImagePath: `/og/${areaSlug}.jpg`,
  });
}


function buildInstallationMetadata(areaSlug: string): Metadata {
  const areaName = formatAreaName(areaSlug);

  if (areaSlug === 'birmingham') {
    return buildMetadata({
      absoluteTitle: 'Gutter Installation Birmingham | New uPVC Systems Fitted | WOW Gutters Ltd',
      description:
        'Professional uPVC gutter installation in Birmingham. Free survey, measured and fitted with correct fall, fully insured workmanship. Call WOW Gutters Ltd: 07421 433910.',
      canonicalPath: installationAreaPath(areaSlug),
      ogImagePath: '/gutter-installation.webp',
    });
  }

  const cityLanding = getInstallationCityLanding(areaSlug);
  if (cityLanding) {
    return buildMetadata({
      absoluteTitle: cityLanding.titleTag,
      description: cityLanding.metaDescription,
      canonicalPath: installationAreaPath(areaSlug),
      ogImagePath: '/gutter-installation.webp',
    });
  }

  const suburb = getInstallationSuburbLanding(areaSlug);
  if (suburb) {
    const intro = suburb.whyParagraphs[0] ?? '';
    const description =
      intro.length > 155 ? `${intro.slice(0, 152).trim()}…` : intro ||
      `Professional gutter installation in ${suburb.city}. New uPVC systems measured, supplied and fitted with professional flow testing. Call 07421 433910.`;
    return buildMetadata({
      absoluteTitle: `${suburb.heroTitleLine1} | WOW Gutters Ltd`,
      description,
      canonicalPath: installationAreaPath(areaSlug),
      ogImagePath: '/gutter-installation.webp',
    });
  }

  const generated = getInstallationGeneratedLanding(areaSlug);
  if (generated) {
    return buildMetadata({
      absoluteTitle: generated.titleTag,
      description: generated.metaDescription,
      canonicalPath: installationAreaPath(areaSlug),
      ogImagePath: '/gutter-installation.webp',
    });
  }

  return buildMetadata({
    title: `Gutter Installation ${areaName}`,
    description: `Professional gutter installation in ${areaName}. New uPVC systems measured, supplied and fitted with professional flow testing. Call WOW Gutters Ltd: 07421 433910.`,
    canonicalPath: installationAreaPath(areaSlug),
    ogImagePath: '/gutter-installation.webp',
  });
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;

  const leics = leicsPageFromSlug(params.slug);
  if (leics) {
    const data = buildLeicsLanding(leics.service, leics.town);
    return buildMetadata({
      absoluteTitle: data.titleTag,
      description: data.metaDescription,
      canonicalPath: leicsPath(leics.service, leics.town.slug),
      ogImagePath: leics.service === 'roof' ? '/roof-cleaning.JPG' : '/og/default.jpg',
    });
  }

  const gutterSlug = getGutterAreaSlug(params.slug);
  if (gutterSlug) return buildGutterMetadata(gutterSlug);

  const roofSlug = getRoofAreaSlug(params.slug);
  if (roofSlug) return buildRoofMetadata(roofSlug);

  const repairSlug = getRepairAreaSlug(params.slug);
  if (repairSlug) return buildRepairMetadata(repairSlug);


  const installationSlug = getInstallationAreaSlug(params.slug);
  if (installationSlug) return buildInstallationMetadata(installationSlug);

  const keywordSlug = getKeywordSlug(params.slug);
  if (keywordSlug) {
    const page = getKeywordPage(keywordSlug);
    if (page) {
      return buildMetadata({
        absoluteTitle: page.titleTag,
        description: page.metaDescription,
        canonicalPath: `/${keywordSlug}/`,
      });
    }
  }

  return { title: 'Not found' };
}

export default async function SingleSegmentAreaPage(props: PageProps) {
  const params = await props.params;

  const typoRedirect = COMMON_TYPOS[params.slug];
  if (typoRedirect) {
    return <ClientRedirect to={typoRedirect} />;
  }

  const leicsPage = renderLeicestershireLanding(params.slug);
  if (leicsPage) return leicsPage;

  const gutterAreaSlug = getGutterAreaSlug(params.slug);
  if (gutterAreaSlug) {
    if (gutterAreaSlug === 'birmingham') {
      const url = 'https://wowgutters.co.uk/gutter-cleaning-birmingham/';
      return (
        <>
          <LocalBusinessSchema
            city="Birmingham"
            url={url}
            priceFrom={100}
            priceTo={200}
            nearbyAreas={['Solihull', 'Sutton Coldfield', 'Wolverhampton', 'Walsall', 'Dudley', 'West Bromwich']}
            geo={{ latitude: 52.4862, longitude: -1.8904 }}
            postcodes={['B1', 'B13', 'B14', 'B15', 'B16', 'B17', 'B23', 'B27', 'B28', 'B29', 'B31', 'B43', 'B73', 'B74', 'B76']}
            faqs={buildCitySchemaFaqs({
              city: 'Birmingham',
              slug: 'birmingham',
              priceFrom: 100,
              priceTo: 200,
              postcodes: ['B1', 'B13', 'B14', 'B15', 'B16', 'B17', 'B23', 'B27', 'B28', 'B29', 'B31', 'B43', 'B73', 'B74', 'B76'],
              nearbyAreas: ['Solihull', 'Sutton Coldfield', 'Wolverhampton', 'Walsall', 'Dudley', 'West Bromwich'],
            })}
          />
          <BirminghamGutterCleaningPage />
        </>
      );
    }

    const maybeCity = renderCityLanding(gutterAreaSlug);
    if (maybeCity) return maybeCity;

    const maybeSuburb = renderSuburbLanding(gutterAreaSlug);
    if (maybeSuburb) return maybeSuburb;

    const generated = renderGeneratedAreaLanding(gutterAreaSlug);
    if (generated) return generated;

    notFound();
  }

  const roofAreaSlug = getRoofAreaSlug(params.slug);
  if (roofAreaSlug) {
    if (roofAreaSlug === 'birmingham') {
      return renderBirminghamRoofLanding();
    }

    const maybeCity = renderRoofCityLanding(roofAreaSlug);
    if (maybeCity) return maybeCity;

    const maybeSuburb = renderRoofSuburbLanding(roofAreaSlug);
    if (maybeSuburb) return maybeSuburb;

    const generated = renderRoofGeneratedAreaLanding(roofAreaSlug);
    if (generated) return generated;

    notFound();
  }

  const repairAreaSlug = getRepairAreaSlug(params.slug);
  if (repairAreaSlug) {
    if (repairAreaSlug === 'birmingham') {
      return renderBirminghamRepairLanding();
    }

    const maybeCity = renderRepairCityLanding(repairAreaSlug);
    if (maybeCity) return maybeCity;

    const maybeSuburb = renderRepairSuburbLanding(repairAreaSlug);
    if (maybeSuburb) return maybeSuburb;

    const generated = renderRepairGeneratedAreaLanding(repairAreaSlug);
    if (generated) return generated;

    notFound();
  }


  const installationAreaSlug = getInstallationAreaSlug(params.slug);
  if (installationAreaSlug) {
    if (installationAreaSlug === 'birmingham') {
      return renderBirminghamInstallationLanding();
    }

    const maybeCity = renderInstallationCityLanding(installationAreaSlug);
    if (maybeCity) return maybeCity;

    const maybeSuburb = renderInstallationSuburbLanding(installationAreaSlug);
    if (maybeSuburb) return maybeSuburb;

    const generated = renderInstallationGeneratedAreaLanding(installationAreaSlug);
    if (generated) return generated;

    notFound();
  }

  const keywordSlug = getKeywordSlug(params.slug);
  if (keywordSlug) {
    const page = getKeywordPage(keywordSlug);
    if (page) {
      return (
        <>
          <KeywordLandingPage page={page} />
          <PriorityLinks path={`/${keywordSlug}/`} />
        </>
      );
    }
  }

  notFound();
}
