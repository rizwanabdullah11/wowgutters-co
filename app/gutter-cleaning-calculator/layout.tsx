import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Gutter Cleaning Cost Calculator – Instant Quote | WOW Gutters',
  description:
    'Free gutter cleaning cost calculator. Pick your house type and storeys for a fixed price in seconds: 2-bed £100, 3-bed £110, 4+ bed from £200. No VAT added.',
  canonicalPath: '/gutter-cleaning-calculator/',
  keepTitleSegments: true,
});

export default function CalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
