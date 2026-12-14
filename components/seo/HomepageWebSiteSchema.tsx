/**
 * WebSite Schema for Homepage
 * Declares site identity to Google's Knowledge Graph
 */
export default function HomepageWebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "WOW Gutters Ltd",
    "url": "https://wowgutters.co.uk"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
