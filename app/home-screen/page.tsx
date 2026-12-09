import HeroSection from '@/components/sections/HeroSection';
import TrustPriceStrip from '@/components/sections/TrustPriceStrip';
import HomeTrustReviews from '@/components/sections/HomeTrustReviews';
import HomeServiceAreasHub from '@/components/sections/HomeServiceAreasHub';
import ProfessionalServices from '@/components/sections/ProfessionalServices';
import HowCanWeHelp from '@/components/sections/HowCanWeHelp';
import GutterServicesRange from '@/components/sections/GutterServicesRange';
import BlogSection from '@/components/sections/BlogSection';
import QuestionsAnswers from '@/components/sections/QuestionsAnswers';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import FeaturesSection from '@/components/sections/FeaturesSection';
import GetTheBest from '@/components/sections/GetTheBest';
import FindLocalTeam from '@/components/sections/FindLocalTeam';
import HelpIsHere from '@/components/sections/HelpIsHere';
import HomepageSchema from '@/components/seo/HomepageSchema';
import HomepageFAQSchema from '@/components/seo/HomepageFAQSchema';
import HomepageWebSiteSchema from '@/components/seo/HomepageWebSiteSchema';
import BeforeAfterShowcase from '@/components/sections/BeforeAfterShowcase';

/** All sections statically imported so SSG HTML includes full body copy (audit 12.04). */
export default function HomeScreen() {
  return (
    <div>
      <HomepageSchema />
      <HomepageFAQSchema />
      <HomepageWebSiteSchema />
      <HeroSection />
      <TrustPriceStrip />
      <HomeTrustReviews />
      <BeforeAfterShowcase limit={4} heading="Recent jobs across Birmingham & the West Midlands" />
      <HomeServiceAreasHub />
      <ProfessionalServices />
      <HowCanWeHelp />
      <GutterServicesRange />
      {/* Dec 8 2026: HotWashBanner (hot-wash/exterior cleaning) removed from the homepage to keep it on gutter cleaning. */}
      <BlogSection />
      <QuestionsAnswers />
      <WhyChooseUs />
      <FeaturesSection />
      <GetTheBest />
      <FindLocalTeam />
      <HelpIsHere />
    </div>
  );
}
