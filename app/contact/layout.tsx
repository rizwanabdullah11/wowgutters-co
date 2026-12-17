import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { buildContactPageSchemaGraph } from '@/lib/pageSchemaGraphs';
import PageSchema from '@/components/seo/PageSchema';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us: Free Gutter Cleaning Quote',
  description:
    'Contact WOW Gutters Ltd for a free quote anywhere in our service area. Call 07421 433910, email support@wowgutters.co.uk or request a free quote online.',
  canonicalPath: '/contact/',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema id="schema-contact" data={buildContactPageSchemaGraph()} />
      {children}
    </>
  );
}
