/**
 * Per-URL sitemap <lastmod> from REAL dates (used by post-sitemap-sync.mjs).
 *
 *  - Blog posts: the post's own dateModified (falls back to datePublished), read from the
 *    Article/BlogPosting JSON-LD in the exported out/blog/<slug>/index.html.
 *  - /blog/: the date of the newest post, because that is when the list last changed.
 *  - Other pages: the last git commit that touched the page's own source file
 *    (app/<route>/page.tsx, or app/page.tsx for "/"), skipping LAYOUT_ONLY_COMMITS.
 *  - Pages with no file of their own (town and keyword pages drawn by app/[slug]/page.tsx)
 *    get no <lastmod>: the template's commit date says nothing about one page's content.
 *  - No real date available → <lastmod> is omitted (never a made-up or shared date).
 *  - Every date is written in UTC ("...Z").
 *
 * Also strips <changefreq> and <priority> (Google ignores both).
 */

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { normalizePath } = require('./sitemap-config.cjs');

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'out');

/**
 * Commits that edited many page files without changing what the pages say. Add the full hash
 * here after a site-wide layout or code change, so it does not mark every page as updated.
 */
const LAYOUT_ONLY_COMMITS = new Set([
  'e3727a11d976708341d5a99eae716e2ef89097d4', // 11 Dec 2026: reviews strip added to every page
  'e968c74751d017ce7b0287d44eaa513b07585a96', // 14 Dec 2026: duplicate hero preload removed from app/page.tsx
]);

let gitDates = null;
/** file (repo-relative, forward slashes) → UTC date of the latest content commit touching it */
function loadGitDates() {
  if (gitDates) return gitDates;
  gitDates = new Map();
  try {
    const log = execFileSync('git', ['log', '--format=@@%H %cI', '--name-only', '--', 'app'], {
      cwd: ROOT,
      encoding: 'utf8',
      maxBuffer: 256 * 1024 * 1024,
    });
    let current = null;
    for (const line of log.split(/\r?\n/)) {
      if (line.startsWith('@@')) {
        const [hash, date] = line.slice(2).trim().split(' ');
        current = LAYOUT_ONLY_COMMITS.has(hash) ? null : isoDate(date);
      }
      else if (line && current && !gitDates.has(line)) gitDates.set(line, current);
    }
  } catch {
    console.warn('content-freshness: git history unavailable — non-blog URLs get no <lastmod>');
  }
  return gitDates;
}

/** Any date → UTC, e.g. 2026-12-09T15:56:18Z. Null when it is missing or not a date. */
function isoDate(value) {
  if (!value) return null;
  let d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  // "9 December 2026" has no time zone, so JS reads it as local midnight and a UK or Pakistan
  // build machine would shift it to another day. Read dates without a time as UTC.
  if (!/\d:\d/.test(String(value)) && !/^\d{4}-\d{2}-\d{2}$/.test(String(value))) {
    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  }
  return d.toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function collectNodes(data, acc = []) {
  if (Array.isArray(data)) data.forEach((d) => collectNodes(d, acc));
  else if (data && typeof data === 'object') {
    acc.push(data);
    if (data['@graph']) collectNodes(data['@graph'], acc);
  }
  return acc;
}

function blogLastMod(norm) {
  const file = path.join(OUT, norm, 'index.html');
  if (!fs.existsSync(file)) return null;
  const html = fs.readFileSync(file, 'utf8');
  const scripts = html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g);
  for (const [, json] of scripts) {
    let data;
    try { data = JSON.parse(json); } catch { continue; }
    for (const node of collectNodes(data)) {
      const types = [].concat(node['@type'] || []);
      if (!types.some((t) => t === 'BlogPosting' || t === 'Article' || t === 'NewsArticle')) continue;
      const d = isoDate(node.dateModified) || isoDate(node.datePublished);
      if (d) return d;
    }
  }
  return null;
}

function pageLastMod(norm) {
  const dates = loadGitDates();
  const route = norm === '/' ? '' : norm.replace(/^\/|\/$/g, '');
  const candidates = route
    ? [`app/${route}/page.tsx`, `app/${route}/page.ts`, `app/${route}/layout.tsx`]
    : ['app/page.tsx'];
  for (const file of candidates) {
    if (dates.has(file)) return dates.get(file);
  }
  return null;
}

/** Newest post date (ISO strings sort by time). */
function newestBlogLastMod() {
  const dir = path.join(OUT, 'blog');
  if (!fs.existsSync(dir)) return null;
  return fs.readdirSync(dir).map((slug) => blogLastMod(`/blog/${slug}/`)).filter(Boolean).sort().pop() ?? null;
}

function getLastModForPath(p) {
  const norm = normalizePath(p);
  if (norm === '/blog/') return newestBlogLastMod() ?? pageLastMod(norm);
  if (/^\/blog\/[^/]+\/$/.test(norm)) return blogLastMod(norm);
  return pageLastMod(norm);
}

function refreshSitemapLastmods(xml) {
  return xml
    .replace(/[ \t]*<changefreq>[^<]*<\/changefreq>\r?\n?/g, '')
    .replace(/[ \t]*<priority>[^<]*<\/priority>\r?\n?/g, '')
    .replace(/<url>([\s\S]*?)<\/url>/g, (block) => {
      const locMatch = block.match(/<loc>https:\/\/wowgutters\.co\.uk([^<]*)<\/loc>/);
      if (!locMatch) return block;
      const lastmod = getLastModForPath(locMatch[1] || '/');
      const stripped = block.replace(/[ \t]*<lastmod>[^<]*<\/lastmod>\r?\n?/g, '');
      return lastmod ? stripped.replace('</url>', `<lastmod>${lastmod}</lastmod>\n</url>`) : stripped;
    });
}

module.exports = {
  getLastModForPath,
  refreshSitemapLastmods,
};
