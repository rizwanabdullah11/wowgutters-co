/**
 * Single source of truth for Apache/LiteSpeed (.htaccess) on Hostinger static hosting.
 * Written to out/.htaccess after `next build` (see postexport-fix-index.mjs).
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { isNoindexPolicyPath } = require('../lib/index-policy.cjs');
const AREA_POLICY = require('../lib/area-index-policy.json');

/**
 * Redirect targets must be INDEXABLE pages (Nov 2026 audit). Google saw ~95 old URLs that
 * 301'd into noindex town pages, so their ranking signals were thrown away. Every redirect
 * target below is resolved through resolveTarget(): it follows chains to the final page and,
 * if that page is noindex (lib/index-policy.cjs), moves up to the parent town hub instead.
 *
 * PARENT_TOWN: noindex suburb → the indexable town page it belongs to. Suburbs not listed are
 * Birmingham districts (→ /gutter-cleaning-birmingham/). 'SERVICE' = no local hub (out of area).
 */
const PARENT_TOWN = {
  // Nov 2026: Rednal is covered by the Rubery & Rednal B45 page
  rednal: 'rubery',
  // Walsall
  aldridge: 'walsall', bentley: 'walsall', bloxwich: 'walsall', brownhills: 'walsall', darlaston: 'walsall',
  pelsall: 'walsall', pleck: 'walsall', rushall: 'walsall', shelfield: 'walsall', streetly: 'walsall',
  willenhall: 'walsall', 'short-heath': 'walsall',
  // Wolverhampton
  bilston: 'wolverhampton', bushbury: 'wolverhampton', compton: 'wolverhampton', coseley: 'wolverhampton',
  ettingshall: 'wolverhampton', 'fallings-park': 'wolverhampton', finchfield: 'wolverhampton',
  'heath-town': 'wolverhampton', 'low-hill': 'wolverhampton', 'merry-hill-wolverhampton': 'wolverhampton',
  oxley: 'wolverhampton', parkfield: 'wolverhampton', penn: 'wolverhampton', tettenhall: 'wolverhampton',
  wednesfield: 'wolverhampton', 'whitmore-reans': 'wolverhampton',
  // Coventry
  allesley: 'coventry', 'bell-green': 'coventry', binley: 'coventry', canley: 'coventry', cheylesmore: 'coventry',
  coundon: 'coventry', earlsdon: 'coventry', foleshill: 'coventry', holbrooks: 'coventry', keresley: 'coventry',
  longford: 'coventry', radford: 'coventry', 'tile-hill': 'coventry', walsgrave: 'coventry', wyken: 'coventry',
  bedworth: 'coventry',
  // Dudley & Stourbridge
  'brierley-hill': 'dudley', gornal: 'dudley', kingswinford: 'dudley', netherton: 'dudley', pensnett: 'dudley',
  sedgley: 'dudley', 'quarry-bank': 'dudley', amblecote: 'stourbridge', lye: 'stourbridge',
  wollaston: 'stourbridge', wordsley: 'stourbridge',
  // Sandwell
  blackheath: 'sandwell', 'cradley-heath': 'sandwell', 'great-bridge': 'sandwell', oldbury: 'sandwell',
  'rowley-regis': 'sandwell', tipton: 'sandwell', tividale: 'sandwell', wednesbury: 'sandwell',
  // Solihull
  'balsall-common': 'solihull', bickenhill: 'solihull', 'castle-bromwich': 'solihull', 'chelmsley-wood': 'solihull',
  dorridge: 'solihull', elmdon: 'solihull', fordbridge: 'solihull', 'hampton-in-arden': 'solihull',
  'hockley-heath': 'solihull', knowle: 'solihull', 'marston-green': 'solihull', meriden: 'solihull',
  olton: 'solihull', shirley: 'solihull', silhill: 'solihull', 'smiths-wood': 'solihull',
  // Sutton Coldfield
  boldmere: 'sutton-coldfield', 'four-oaks': 'sutton-coldfield', 'mere-green': 'sutton-coldfield',
  minworth: 'sutton-coldfield', walmley: 'sutton-coldfield', 'wylde-green': 'sutton-coldfield',
  // Worcestershire & others
  'droitwich-spa': 'worcester', malvern: 'worcester', evesham: 'worcester', wythall: 'bromsgrove',
  tamworth: 'lichfield',
  // Out of area / no local hub
  derby: 'SERVICE', stoke: 'SERVICE', warwick: 'SERVICE', stratford: 'SERVICE', westmidlands: 'SERVICE',
};

function keywordMap() {
  return JSON.parse(readFileSync(join(process.cwd(), 'lib/keyword-redirects.json'), 'utf8'));
}

function fallbackFor(path) {
  const area = path.match(/^\/(gutter-cleaning|roof-cleaning)-([a-z0-9-]+)\/$/);
  if (area) {
    const [, kind, slug] = area;
    const parent = PARENT_TOWN[slug] ?? 'birmingham';
    const generic = kind === 'roof-cleaning' ? '/roof-cleaning/' : '/services/gutter-cleaning/';
    if (parent === 'SERVICE' || parent === slug) return generic;
    const hub = `/${kind}-${parent}/`;
    return isNoindexPolicyPath(hub) ? generic : hub;
  }
  if (/^\/gutter-repairs?-/.test(path)) return '/gutter-repairs/';
  if (/^\/gutter-installation-/.test(path)) return '/services/gutter-installation/';
  return '/services/gutter-cleaning/';
}

const readJson = (file) => JSON.parse(readFileSync(join(process.cwd(), file), 'utf8'));

/** Every old path that has its own 301 outside keyword-redirects.json: '/old/' → '/new/'. */
function legacyTargets() {
  return {
    ...Object.fromEntries(
      Object.entries(readJson('scripts/blog-legacy-redirects.json')).map(([from, to]) => [`/blog/${from}/`, `/blog/${to}/`])
    ),
    ...Object.fromEntries(
      Object.entries(readJson('scripts/legacy-path-redirects.json')).map(([from, to]) => [`/${from}/`, to])
    ),
    '/services/commercial-property-gutter-maintenance/': '/services/commercial-gutter-cleaning/',
  };
}
const LEGACY_TARGETS = legacyTargets();

/** Old URL → old URL → page becomes old URL → page. Noindex posts stay the target: they are live. */
function followLegacy(to) {
  let t = to;
  for (let i = 0; i < 6 && LEGACY_TARGETS[t]; i++) t = LEGACY_TARGETS[t];
  return t;
}

/** Follow redirect chains and step out of noindex pages, so every 301 lands on one indexable page. */
function resolveTarget(to, map = keywordMap()) {
  let t = to;
  const seen = new Set();
  for (let i = 0; i < 6 && t !== 'GONE'; i++) {
    if (seen.has(t)) break;
    seen.add(t);
    const slug = t.replace(/^\/|\/$/g, '');
    const next = map.redirects[slug] ?? map.staticPages[slug] ?? LEGACY_TARGETS[t];
    if (next && next !== t) { t = next; continue; }
    if (t !== '/' && isNoindexPolicyPath(t)) { t = fallbackFor(t); continue; }
    break;
  }
  return t;
}

/**
 * Old service-area URLs (gutter-inspection-x, exterior-upvc-cleaning-x, /areas/x …) used to 301
 * to /gutter-cleaning-x/ even when that page is noindex. For those towns, send them straight to
 * the indexable parent page instead. Runs before the generic pattern rules.
 */
function noindexAreaRedirectRules() {
  const map = keywordMap();
  const gutterPrefixes = '(?:gutter-cleaning/|areas/|gutter-inspection-|commercial-gutter-cleaning-|commercial-gutter-clearing-|exterior-upvc-cleaning-|conservatory-cleaning-|conservatory-gutter-cleaning-)';
  const roofPrefixes = '(?:roof-inspection-|commercial-roof-cleaning-|conservatory-roof-cleaning-)';
  const lines = [];
  for (const slug of AREA_POLICY.areaSlugs) {
    const g = `/gutter-cleaning-${slug}/`;
    if (isNoindexPolicyPath(g)) lines.push(`  RewriteRule ^${gutterPrefixes}${slug}/?$ ${resolveTarget(g, map)} [R=301,L]`);
    const r = `/roof-cleaning-${slug}/`;
    if (isNoindexPolicyPath(r)) lines.push(`  RewriteRule ^${roofPrefixes}${slug}/?$ ${resolveTarget(r, map)} [R=301,L]`);
  }
  return lines.join('\n');
}

/** Day-1 consolidation map (lib/keyword-redirects.json): slug → target path, or GONE (410). */
function keywordRedirectRules() {
  const map = keywordMap();
  const rule = (slug, to) => {
    const target = resolveTarget(to, map);
    return target === 'GONE'
      ? `  RewriteRule ^${slug}/?$ - [G,L]`
      : `  RewriteRule ^${slug}/?$ ${target} [R=301,L]`;
  };
  const staticPages = Object.entries(map.staticPages)
    .filter(([slug]) => slug !== 'gutters-cleaning') // already handled in Legacy paths
    .map(([slug, to]) => rule(slug, to));
  const pages = Object.entries(map.redirects)
    .filter(([slug]) => !(slug in map.staticPages))
    .map(([slug, to]) => rule(slug, to));
  return { staticPages: staticPages.join('\n'), pages: pages.join('\n'), count: pages.length };
}

/** Old blog slugs + old page paths still linked from outside (were 404 until Oct 27 2026). */
function legacyLinkRules() {
  const blog = JSON.parse(readFileSync(join(process.cwd(), 'scripts/blog-legacy-redirects.json'), 'utf8'));
  const paths = JSON.parse(readFileSync(join(process.cwd(), 'scripts/legacy-path-redirects.json'), 'utf8'));
  const esc = (s) => s.replace(/[.+*?^$()[\]{}|\\]/g, '\\$&');
  const blogRules = Object.entries(blog).map(
    ([from, to]) => `  RewriteRule ^blog/${esc(from)}/?$ ${followLegacy(`/blog/${to}/`)} [R=301,L]`
  );
  const pathRules = Object.entries(paths).map(
    ([from, to]) => `  RewriteRule ^${esc(from)}/?$ ${resolveTarget(to)} [R=301,L]`
  );
  return [...pathRules, ...blogRules].join('\n');
}

export function generateHostingerHtaccess() {
  const kw = keywordRedirectRules();
  const legacy = legacyLinkRules();
  const noindexAreas = noindexAreaRedirectRules();
  return `Options -MultiViews -Indexes
DirectoryIndex index.html

# MIME types (required for Next.js static chunks on Apache/LiteSpeed)
<IfModule mod_mime.c>
  AddType application/javascript .js
  AddType text/javascript .js
  AddType text/css .css
  AddType application/json .json
  AddType application/xml .xml
  AddType text/plain .txt
  AddType image/svg+xml .svg
  AddType font/woff2 .woff2
  AddType font/woff .woff
  AddType application/vnd.ms-fontobject .eot
  AddType font/ttf .ttf
  AddType font/otf .otf
</IfModule>

AddDefaultCharset UTF-8

# Long-cache static assets (PageSpeed 03.07 — Hostinger/Apache)
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType text/javascript "access plus 1 year"
  ExpiresByType image/webp "access plus 1 month"
  ExpiresByType image/jpeg "access plus 1 month"
  ExpiresByType image/png "access plus 1 month"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>

<IfModule mod_headers.c>
  # Audit 05.04 — HSTS (static export: headers live here, not next.config)
  Header always set Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"

  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set Referrer-Policy "strict-origin-when-cross-origin"

  # Quote modal scripts — must stay fresh (before generic .js rules)
  <FilesMatch "^(wow-quote-form-init|wow-quote-config|wow-cta-dialog-init|wow-analytics)\\.js$">
    Header set Cache-Control "no-store, no-cache, must-revalidate, max-age=0"
  </FilesMatch>

  # Next.js hashed bundles: FilesMatch only sees the filename, NOT /_next/static/ path
  <LocationMatch "^/_next/static/">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </LocationMatch>

  # Fallback for CSS/JS/font assets (excludes wow-* scripts matched above)
  <FilesMatch "\\.(css|js|mjs|woff2|woff|ttf|otf)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>

  # Images & media in site root / public folder
  <FilesMatch "\\.(avif|webp|jpg|jpeg|png|gif|svg|ico|mp4|webm|eot)$">
    Header set Cache-Control "public, max-age=2592000, stale-while-revalidate=86400"
  </FilesMatch>

  # HTML — short cache so content updates propagate
  <FilesMatch "\\.html$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>

  # Crawler control files — Google must see new versions after each deploy.
  # (Oct 2026: Hostinger CDN served a 2-week-old robots.txt/sitemap.xml as
  # "max-age=31536000, immutable" when no header was set here.)
  <FilesMatch "^(robots\\.txt|sitemap.*\\.xml|llm.*\\.txt)$">
    Header set Cache-Control "public, max-age=3600, must-revalidate"
  </FilesMatch>

  # Next.js page data keeps the same file name on every deploy, so never cache it long-term.
  # (Dec 2026: the CDN kept serving the 12 Dec build's copies after the 14 Dec deploy.)
  <FilesMatch "^(index|__next\\..+)\\.txt$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>

# Gzip fallback when Brotli is unavailable
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css text/javascript application/javascript application/json image/svg+xml
</IfModule>

# Block PHP execution in static site root
<FilesMatch "\\.(php|php3|php4|php5|php7|php8|phtml|phar|pl|py|jsp|asp|sh|cgi)$">
  Require all denied
</FilesMatch>

<IfModule mod_rewrite.c>
  RewriteEngine On

  # Canonical host: HTTPS + bare domain (no www)
  RewriteCond %{HTTPS} off [OR]
  RewriteCond %{HTTP_HOST} ^www\\.wowgutters\\.co\\.uk$ [NC]
  RewriteRule ^(.*)$ https://wowgutters.co.uk/$1 [R=301,L]

  # Audit 05.05 — legacy / alternate domains → wowgutters.co.uk (when pointed at this Hostinger site)
  RewriteCond %{HTTP_HOST} ^(www\\.)?wow-gutters\\.com$ [NC,OR]
  RewriteCond %{HTTP_HOST} ^(www\\.)?wow-gutters\\.co\\.uk$ [NC]
  RewriteRule ^(.*)$ https://wowgutters.co.uk/$1 [R=301,L]

  # Any other hostname on this vhost → canonical
  RewriteCond %{HTTP_HOST} !^wowgutters\\.co\\.uk$ [NC]
  RewriteRule ^(.*)$ https://wowgutters.co.uk/$1 [R=301,L]

  # Dec 2026: /blog/x// (double slash) was indexed as a separate URL. Collapse repeated
  # slashes with a 301 (one pair per hop; the query string is kept).
  RewriteCond %{THE_REQUEST} ^[A-Z]+\\s([^?\\s]*?)//+([^?\\s]*)
  RewriteRule ^ %1/%2 [R=301,L]

  # Share images: town pages point at /og/<town>.jpg, which mostly don't exist.
  # Serve the shared default instead of a 404 (Oct 2026).
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteRule ^og/[^/]+\\.jpg$ /og/default.jpg [L]

  # Nov 2026: old area URLs for NOINDEX towns go straight to the indexable parent page
  # (generated from lib/index-policy.cjs — see resolveTarget()).
${noindexAreas}

  # SEO: /gutter-cleaning/{city}/ → /gutter-cleaning-{city}/
  RewriteRule ^gutter-cleaning/([a-zA-Z0-9-]+)/?$ /gutter-cleaning-$1/ [R=301,L]

  # Legacy paths (from vercel.json)
  RewriteRule ^contact-us/?$ /contact/ [R=301,L]
  RewriteRule ^about-us/?$ /about/ [R=301,L]
  RewriteRule ^gutters-cleaning/?$ /services/gutter-cleaning/ [R=301,L]
  RewriteRule ^hot-wash/?$ /services/hot-wash-cleaning/ [R=301,L]
  RewriteRule ^conservatory-cleaning/?$ /services/conservatory/ [R=301,L]

  # Legacy /help/{service-id}/ → canonical /services/{service-id}/
  RewriteRule ^help/gutter-cleaning/?$ /services/gutter-cleaning/ [R=301,L]
  RewriteRule ^help/gutter-repairs/?$ /gutter-repairs/ [R=301,L]
  RewriteRule ^help/repair/?$ /gutter-repairs/ [R=301,L]
  RewriteRule ^services/gutter-repairs/?$ /gutter-repairs/ [R=301,L]
  RewriteRule ^help/upvc-cleaning/?$ /services/upvc-cleaning/ [R=301,L]
  RewriteRule ^help/roof-cleaning/?$ /roof-cleaning/ [R=301,L]
  RewriteRule ^help/clean/?$ /roof-cleaning/ [R=301,L]
  RewriteRule ^services/roof-cleaning/?$ /roof-cleaning/ [R=301,L]
  RewriteRule ^help/inspection/?$ /services/gutter-inspection/ [R=301,L]
  RewriteRule ^help/conservatory/?$ /services/conservatory/ [R=301,L]
  RewriteRule ^help/water-butt/?$ - [G,L]
  RewriteRule ^help/commercial/?$ /services/commercial-gutter-cleaning/ [R=301,L]
  RewriteRule ^services/commercial/?$ /services/commercial-gutter-cleaning/ [R=301,L]
  RewriteRule ^services/commercial-property-gutter-maintenance/?$ /services/commercial-gutter-cleaning/ [R=301,L]
  RewriteRule ^help/gutter-installation/?$ /services/gutter-installation/ [R=301,L]
  RewriteRule ^services/free-gutter-inspection/?$ /services/gutter-inspection/ [R=301,L]
  RewriteRule ^services/inspection/?$ /services/gutter-inspection/ [R=301,L]
  RewriteRule ^help/inspect/?$ /services/gutter-inspection/ [R=301,L]
  # No guarantees offered — old keyword page removed (Oct 2026)
  RewriteRule ^gutter-cleaning-with-guarantee/?$ /services/gutter-cleaning/ [R=301,L]

  # Old blog slugs / old page paths (were 404) — scripts/blog-legacy-redirects.json + legacy-path-redirects.json
${legacy}

  # Blog slug shorten
  RewriteRule ^blog/birmingham-gutter-maintenance-calendar-seasonal-guide/?$ /blog/birmingham-seasonal-gutter-guide/ [R=301,L]
  RewriteRule ^blog/gutter-inspection-save-birmingham-homeowners-thousands/?$ /blog/birmingham-gutter-inspection/ [R=301,L]
  RewriteRule ^blog/blocked-gutters-silently-damaging-birmingham-home-how-to-spot-it/?$ /blog/silent-gutter-damage-birmingham/ [R=301,L]
  # Old blog slugs still linked from ~90 posts (were 404 until Oct 2026)
  RewriteRule ^blog/can-blocked-gutters-cause-damp/?$ /blog/clean-gutters-prevent-damp/ [R=301,L]
  RewriteRule ^blog/hidden-gutter-damage-easier-spot-summer/?$ /blog/hidden-gutter-damage-summer/ [R=301,L]
  # Remaining real 404s from Search Console (Oct 2026)
  RewriteRule ^blog/commercial-warehouse-gutter-clearing-birmingham/?$ /blog/warehouse-gutter-clearing/ [R=301,L]
  RewriteRule ^blog/[0-9]+/?$ /blog/ [R=301,L]
  RewriteRule ^roof-cleaning-solihull-town-centre/?$ /roof-cleaning-solihull/ [R=301,L]

  # Removed service areas hub
  RewriteRule ^service-areas/?$ / [R=301,L]

  # Legacy PascalCase URLs
  RewriteRule ^About/?$ /about/ [R=301,L]
  RewriteRule ^Contact/?$ /contact/ [R=301,L]
  RewriteRule ^Quote/?$ /quote/ [R=301,L]
  RewriteRule ^Services/?$ /services/ [R=301,L]
  RewriteRule ^Blog/?$ /blog/ [R=301,L]
  RewriteRule ^Commercial/?$ /services/commercial-gutter-cleaning/ [R=301,L]
  RewriteRule ^HomeScreen/?$ / [R=301,L]
  RewriteRule ^Navbar/?$ / [R=301,L]
  RewriteRule ^navbar/?$ / [R=301,L]

  # Legacy /areas/{city}/ → /gutter-cleaning-{city}/
  RewriteRule ^areas/([a-zA-Z0-9-]+)/?$ /gutter-cleaning-$1/ [R=301,L]

  # Removed doorway pages (410 Gone)
  RewriteRule ^gutter-cleaning-lytham-st-annes/?$ - [G,L]
  RewriteRule ^gutter-cleaning-whittingham/?$ - [G,L]
  RewriteRule ^gutter-cleaning-london/?$ - [G,L]
  RewriteRule ^gutter-cleaning-callington/?$ - [G,L]
  RewriteRule ^gutter-cleaning-wendover/?$ - [G,L]

  # Removed service area pages → 301 to the matching live page (Oct 2026: several of these
  # still ranked 8–16 in GSC, so pass that ranking on instead of returning 410 Gone).
  # 0) Not towns: "service(s)" would match rule 1 and redirect twice (Dec 2026).
  RewriteRule ^commercial-gutter-cleaning-(?:services|service-near-me)/?$ /services/commercial-gutter-cleaning/ [R=301,L]
  # 1) Same area exists as a gutter / roof cleaning page → send there.
  RewriteCond %{DOCUMENT_ROOT}/gutter-cleaning-$1/index.html -f
  RewriteRule ^(?:gutter-inspection|commercial-gutter-cleaning|commercial-gutter-clearing|exterior-upvc-cleaning|conservatory-cleaning|conservatory-gutter-cleaning)-([a-zA-Z0-9-]+)/?$ /gutter-cleaning-$1/ [R=301,L]
  RewriteCond %{DOCUMENT_ROOT}/roof-cleaning-$1/index.html -f
  RewriteRule ^(?:roof-inspection|commercial-roof-cleaning|conservatory-roof-cleaning)-([a-zA-Z0-9-]+)/?$ /roof-cleaning-$1/ [R=301,L]
  # 2) Otherwise → the main service page.
  RewriteRule ^exterior-upvc-cleaning-[a-zA-Z0-9-]+/?$ /services/upvc-cleaning/ [R=301,L]
  RewriteRule ^commercial-roof-cleaning-[a-zA-Z0-9-]+/?$ /services/commercial-roof-cleaning/ [R=301,L]
  RewriteRule ^commercial-gutter-cleaning-[a-zA-Z0-9-]+/?$ /services/commercial-gutter-cleaning/ [R=301,L]
  RewriteRule ^commercial-gutter-clearing-[a-zA-Z0-9-]+/?$ /services/commercial-gutter-cleaning/ [R=301,L]
  RewriteRule ^roof-inspection-[a-zA-Z0-9-]+/?$ /services/roof-inspection/ [R=301,L]
  RewriteRule ^gutter-inspection-[a-zA-Z0-9-]+/?$ /services/gutter-inspection/ [R=301,L]
  RewriteRule ^conservatory-cleaning-[a-zA-Z0-9-]+/?$ /services/conservatory/ [R=301,L]
  RewriteRule ^conservatory-roof-cleaning-[a-zA-Z0-9-]+/?$ /services/conservatory/ [R=301,L]
  RewriteRule ^conservatory-gutter-cleaning-.*$ /services/conservatory/ [R=301,L]

  # Spam-link URLs from third-party sites (GSC Oct 2026: 1.96M "Alternative page with
  # proper canonical tag" + most 404s). 410 Gone tells Google to drop them for good.
  # Examples: /?shop/T784216772/  /?items/K154523693/m  /?h21230297560550/  /shop/pg/68418848-2
  # Oct 29 2026: GSC showed the live spam pattern is now /?items/<ID>/m — add it plus a
  # catch-all for any "/?word/X123456789..." query, so new variants are dropped too.
  # Real tracking params (gclid, utm_*, fbclid) contain "=" and never match these patterns.
  RewriteCond %{QUERY_STRING} ^(shop|items)/ [NC,OR]
  RewriteCond %{QUERY_STRING} ^[a-z]{2,15}/[a-z]?[0-9]{6,} [NC,OR]
  RewriteCond %{QUERY_STRING} ^[a-z]?[0-9]{8,}/?$ [NC]
  RewriteRule ^$ - [G,L]

  # Nov 23 2026: GSC still shows 1.74M spam variants that slipped past the patterns above
  # (/?l=ftxgialbya1bcbi  /?cate-6  /?cate-19-1722  /?k18510066232106/m) — they returned
  # 200 + canonical to /. Allow-list instead: the homepage has no query-string features,
  # so ANY query on / gets 410 unless it carries a real tracking/ads parameter.
  RewriteCond %{QUERY_STRING} .
  RewriteCond %{QUERY_STRING} !(^|&)(utm_[a-z_]+|gclid|gbraid|wbraid|gad_source|gad_campaignid|dclid|fbclid|msclkid|ttclid|li_fat_id|srsltid|_gl|_rsc)= [NC]
  RewriteRule ^$ - [G,L]

  # Same protection for every other page: no page on this site uses query strings, so
  # /any-page/?junk 301s to the clean URL instead of creating a duplicate Google must
  # canonicalise. Tracking/ads params are kept. Trailing "?" drops the query string.
  RewriteCond %{QUERY_STRING} .
  RewriteCond %{QUERY_STRING} !(^|&)(utm_[a-z_]+|gclid|gbraid|wbraid|gad_source|gad_campaignid|dclid|fbclid|msclkid|ttclid|li_fat_id|srsltid|_gl|_rsc)= [NC]
  RewriteRule ^(.+/)$ /$1? [R=301,L]

  # GSC Nov 2026 real 404: misspelt variant of an already-redirected blog URL
  RewriteRule ^what-happens-if-gutters-arent-cleaned-on-commercial-property/?$ /services/commercial-gutter-cleaning/ [R=301,L]
  RewriteRule ^shop(/.*)?$ - [G,L]

  # Cannibalisation + dead URLs found in GSC (Oct 2026)
  RewriteRule ^west-midlands/gutter-cleaning-birmingham/?$ /gutter-cleaning-birmingham/ [R=301,L]
  RewriteRule ^gutter-cleaners-birmingham/?$ /gutter-cleaning-birmingham/ [R=301,L]
  RewriteRule ^gutter-clearing-birmingham/?$ /gutter-cleaning-birmingham/ [R=301,L]
  RewriteRule ^home/?$ / [R=301,L]
  RewriteRule ^blog/roof-moss-removal-kings-norton-b30-birmingham/?$ ${resolveTarget('/roof-cleaning-kings-norton/')} [R=301,L]

  # Ranking consolidation: thin Birmingham variants → /gutter-cleaning-birmingham/ (Nov 9 2026;
  # previously → homepage, which made the homepage compete for "gutter cleaning birmingham").
  # /gutter-cleaning-birmingham/ is a real page — do NOT redirect it.
  RewriteRule ^trusted-gutter-cleaners-birmingham/?$ /gutter-cleaning-birmingham/ [R=301,L]
  RewriteRule ^next-day-gutter-cleaning-birmingham/?$ /gutter-cleaning-birmingham/ [R=301,L]
  RewriteRule ^autumn-gutter-cleaning-birmingham/?$ /gutter-cleaning-birmingham/ [R=301,L]
  RewriteRule ^residential-gutter-cleaning/?$ / [R=301,L]
  # Blog posts outranking their own service pages → merge into the service page
  RewriteRule ^blog/gutter-cleaning-walsall/?$ /gutter-cleaning-walsall/ [R=301,L]
  RewriteRule ^blog/gutter-cleaning-solihull/?$ /gutter-cleaning-solihull/ [R=301,L]

  # Consolidated pages that still exist as files (must run before "serve existing files")
${kw.staticPages}

  # Day-1 consolidation (Oct 2026): ${kw.count} thin keyword pages → strongest matching page.
  # Runs before "serve existing files" so old folders left on the server still redirect.
  # Requests for files (CSS/JS/images, anything with an extension) skip the whole list.
  RewriteCond %{REQUEST_URI} \\.[a-zA-Z0-9]{1,6}$
  RewriteRule ^ - [S=${kw.count}]
${kw.pages}

  # Never rewrite Next.js bundles — must load as real files
  RewriteRule ^_next/ - [L]

  # Serve existing files and directories
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]

  # Trailing slash for extensionless URLs
  RewriteCond %{REQUEST_URI} !\\.[a-zA-Z0-9]{1,6}$
  RewriteCond %{REQUEST_URI} !/$
  RewriteRule ^(.+)$ $1/ [R=301,L]

  # /path/ → /path/index.html (static export folders)
  RewriteCond %{DOCUMENT_ROOT}/$1/index.html -f
  RewriteRule ^(.+?)/?$ $1/index.html [L]

  # Home
  RewriteCond %{DOCUMENT_ROOT}/index.html -f
  RewriteRule ^$ index.html [L]
</IfModule>

# Custom 404 (generated by app/not-found.tsx → out/404.html)
ErrorDocument 404 /404.html
# Keep 410 responses tiny (spam URLs are crawled in bulk)
ErrorDocument 410 "Gone"
`;
}
