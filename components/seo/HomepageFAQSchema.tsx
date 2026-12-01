import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { HOMEPAGE_FAQS } from '@/lib/homepageFaq';

/**
 * Homepage FAQPage schema. Built from lib/homepageFaq.ts — the same Q&As rendered visibly in
 * QuestionsAnswers ("Quick answers"), so schema and page always match (Google requirement).
 */
export default function HomepageFAQSchema() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOMEPAGE_FAQS.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return <SchemaMarkup id="homepage-faq-schema" data={faqSchema} />;
}
