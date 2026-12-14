/**
 * Sync public/sitemap.xml with required + all area paths (including gutter-repair-*).
 * Safe to run without a full Next build / out/ folder.
 */
const fs = require('node:fs');
const path = require('node:path');
const {
  allAreaSitemapPaths,
  normalizePath,
  REQUIRED_INDEXABLE_PATHS,
  isExcludedSitemapPath,
} = require('./sitemap-config.cjs');
const { refreshSitemapLastmods } = require('./content-freshness.cjs');

const SITE = 'https://wowgutters.co.uk';
const file = path.join(process.cwd(), 'public', 'sitemap.xml');

function parsePaths(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    normalizePath(m[1].replace(SITE, '') || '/'),
  );
}

// lastmod is filled in per URL by refreshSitemapLastmods() below.
function buildUrlEntry(p) {
  return `<url>
<loc>${SITE}${normalizePath(p)}</loc>
</url>`;
}

let xml = fs.readFileSync(file, 'utf8');

// Prune any excluded/removed URLs from public/sitemap.xml
let pruned = 0;
xml = xml.replace(/<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>\s*/g, (block, loc) => {
  const norm = normalizePath(loc.replace(SITE, '') || '/');
  if (isExcludedSitemapPath(norm)) {
    pruned++;
    return '';
  }
  return block;
});
if (pruned > 0) console.log(`sync-public-sitemap: pruned ${pruned} excluded URL(s)`);

const existing = new Set(parsePaths(xml));

const mustInclude = [
  ...REQUIRED_INDEXABLE_PATHS.map(normalizePath),
  ...allAreaSitemapPaths().map(normalizePath),
];

const added = [];
for (const p of mustInclude) {
  if (!existing.has(p)) {
    added.push(p);
    existing.add(p);
  }
}

if (added.length > 0) {
  const block = added.map((p) => buildUrlEntry(p)).join('\n');
  if (!xml.includes('</urlset>')) {
    console.error('public/sitemap.xml missing </urlset>');
    process.exit(1);
  }
  xml = xml.replace('</urlset>', `${block}\n</urlset>`);
}

xml = refreshSitemapLastmods(xml);
fs.writeFileSync(file, xml, 'utf8');

const finalCount = parsePaths(xml).length;
const repair = (xml.match(/\/gutter-repair-[a-z0-9-]+\//g) || []).length;
const cleaning = (xml.match(/\/gutter-cleaning-[a-z0-9-]+\//g) || []).length;
const roof = (xml.match(/\/roof-cleaning-[a-z0-9-]+\//g) || []).length;

console.log(
  JSON.stringify(
    {
      added: added.length,
      total: finalCount,
      repairAreaUrls: repair,
      cleaningAreaUrls: cleaning,
      roofAreaUrls: roof,
      repairAdded: added.filter((p) => p.startsWith('/gutter-repair-')).length,
    },
    null,
    2,
  ),
);
