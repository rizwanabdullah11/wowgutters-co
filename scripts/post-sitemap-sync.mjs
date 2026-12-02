/**
 * After next build (+ optional next-sitemap postbuild), ensure out/sitemap.xml is the
 * single canonical urlset and includes all indexable routes (audit 10.03).
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  REQUIRED_INDEXABLE_PATHS,
  allAreaSitemapPaths,
  normalizePath,
  isExcludedSitemapPath,
} = require('./sitemap-config.cjs');
const { refreshSitemapLastmods } = require('./content-freshness.cjs');

const SITE = 'https://wowgutters.co.uk';
const ROOT = process.cwd();
const OUT = path.join(ROOT, 'out');
const PUBLIC = path.join(ROOT, 'public');
const SITEMAP = path.join(OUT, 'sitemap.xml');

function parseUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

function urlToPath(loc) {
  return normalizePath(loc.replace(SITE, '') || '/');
}

// lastmod is filled in per URL by refreshSitemapLastmods() below.
function buildUrlEntry(path) {
  return `<url>
<loc>${SITE}${normalizePath(path)}</loc>
</url>`;
}

if (!fs.existsSync(SITEMAP)) {
  console.error('post-sitemap-sync: missing out/sitemap.xml');
  process.exit(1);
}

// Remove stale split sitemap (audit 10.03 — one canonical urlset only)
for (const dir of [OUT, PUBLIC]) {
  for (const stale of ['sitemap-0.xml']) {
    const p = path.join(dir, stale);
    if (fs.existsSync(p)) {
      fs.unlinkSync(p);
      console.log(`post-sitemap-sync: removed stale ${path.relative(ROOT, p)}`);
    }
  }
}

let xml = fs.readFileSync(SITEMAP, 'utf8');

// out/sitemap.xml starts as a copy of the committed public/sitemap.xml (next build copies
// public/ → out/), so URLs excluded since the last build would otherwise never leave.
// Prune every <url> that sitemap-config now excludes (redirects, noindex, index policy).
let pruned = 0;
xml = xml.replace(/<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>\s*/g, (block, loc) => {
  if (isExcludedSitemapPath(urlToPath(loc))) {
    pruned++;
    return '';
  }
  return block;
});
if (pruned > 0) console.log(`post-sitemap-sync: pruned ${pruned} excluded URL(s)`);

const existing = new Set(parseUrls(xml).map(urlToPath));

const mustInclude = [
  ...REQUIRED_INDEXABLE_PATHS.map(normalizePath),
  ...allAreaSitemapPaths().map(normalizePath),
];

// Sitemap = every exported page that is indexable and self-canonical (audit Oct 30 2026:
// /roof-cleaning/, /gutter-and-fascia/ and other live pages were missing because the
// sitemap only grew from the committed public/sitemap.xml + a fixed list).
function* exportedPages(dir) {
  for (const name of fs.readdirSync(dir)) {
    if (name === '_next') continue;
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) yield* exportedPages(full);
    else if (name === 'index.html') yield full;
  }
}
const NOT_REAL_PAGES = new Set(['/404/', '/_not-found/']);
const noindexedPaths = new Set();
for (const file of exportedPages(OUT)) {
  const rel = path.relative(OUT, path.dirname(file)).split(path.sep).join('/');
  if (rel.startsWith('hostinger-alternate-domains')) continue;
  const pagePath = normalizePath(rel ? `/${rel}/` : '/');
  const html = fs.readFileSync(file, 'utf8');
  if (/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html)) {
    // Error-page templates are not real pages — keep them out of sitemap-removed.xml
    if (!NOT_REAL_PAGES.has(pagePath)) noindexedPaths.add(pagePath);
    continue;
  }
  if (isExcludedSitemapPath(pagePath)) continue;
  if (/<title>\s*(Not found|Redirecting)/i.test(html)) continue;
  const canonical = /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i.exec(html)?.[1];
  if (!canonical || urlToPath(canonical) !== pagePath) continue;
  mustInclude.push(pagePath);
}

const added = [];
for (const p of mustInclude) {
  if (!existing.has(p)) {
    added.push(p);
    existing.add(p);
  }
}

if (added.length > 0) {
  const block = added.map((p) => buildUrlEntry(p)).join('\n');
  xml = xml.replace('</urlset>', `${block}\n</urlset>`);
  console.log(`post-sitemap-sync: appended ${added.length} missing URL(s)`);
} else {
  console.log('post-sitemap-sync: all required URLs already present');
}
fs.writeFileSync(SITEMAP, xml, 'utf8');

let finalXml = fs.readFileSync(SITEMAP, 'utf8');
finalXml = refreshSitemapLastmods(finalXml);
fs.writeFileSync(SITEMAP, finalXml, 'utf8');
const finalCount = parseUrls(finalXml).length;

function writeWithRetry(targetPath, content, retries = 5, delayMs = 150) {
  for (let i = 0; i < retries; i++) {
    try {
      fs.writeFileSync(targetPath, content, 'utf8');
      return;
    } catch (err) {
      if (i === retries - 1) throw err;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, delayMs);
    }
  }
}

// Keep public/ in sync so repo + next build copy match deploy artifact
writeWithRetry(path.join(PUBLIC, 'sitemap.xml'), finalXml);
console.log(`post-sitemap-sync: synced public/sitemap.xml from out (${finalCount} URLs)`);
console.log(`post-sitemap-sync: out/sitemap.xml has ${finalCount} URLs`);

// Temporary sitemap-removed.xml listing every noindexed URL so Google recrawls & drops them faster
const removedEntries = [...noindexedPaths]
  .sort()
  .map((p) => `<url>\n<loc>${SITE}${p}</loc>\n</url>`)
  .join('\n');
const removedXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${removedEntries}\n</urlset>\n`;
writeWithRetry(path.join(OUT, 'sitemap-removed.xml'), removedXml);
writeWithRetry(path.join(PUBLIC, 'sitemap-removed.xml'), removedXml);
console.log(`post-sitemap-sync: wrote sitemap-removed.xml (${noindexedPaths.size} noindexed URLs)`);
