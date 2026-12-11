import type { Metadata } from 'next';

export const metadata: Metadata = {
  // Dec 11 2026: one job per price page — this is THE price list for Birmingham / West Midlands.
  title: { absolute: 'Gutter Cleaning Prices Birmingham | From £100 | WOW Gutters' },
  description: 'Gutter cleaning from £100 (2-bed) & £110 (3-bed). Conservatory gutters £50, fascia & soffit £90, roof cleaning from £500 across the West Midlands.',
  alternates: {
    canonical: 'https://wowgutters.co.uk/gutter-cleaning-prices/',
  },
  openGraph: {
    url: 'https://wowgutters.co.uk/gutter-cleaning-prices/',
    title: 'Gutter Cleaning Prices Birmingham | From £100 | WOW Gutters',
  },
  twitter: {
    title: 'Gutter Cleaning Prices Birmingham | From £100 | WOW Gutters',
  },
};

export default function PricesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
