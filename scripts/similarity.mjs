/**
 * Flags town pages that are near-copies of each other. Run after `npm run build`:
 *
 *   npm run similarity            (writes location-page-similarity.csv)
 *
 * Score = share of 5-word phrases two pages have in common (0 = nothing, 1 = identical), after
 * removing scripts, the shared header/footer and the page's own town name. Plain letter-count
 * similarity (Python's quick_ratio) is not used: any two English pages score above 0.9 with it.
 * Only pages in sitemap.xml are compared; redirected and noindexed pages can't hurt rankings.
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.argv[2] || 'out';
const REPORT = 'location-page-similarity.csv';

function words(html, slug) {
  const town = slug.replace(/^gutter-cleaning-/, '').replace(/-/g, '[\\s-]+');
  return html
    .slice(Math.max(0, html.indexOf('<body')))
    .replace(/<(script|style|nav|header|footer|svg|noscript|dialog)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .toLowerCase()
    .replace(new RegExp(`\\b${town}\\b`, 'g'), 'town')
    .match(/[a-z0-9£]+/g) || [];
}

const sitemap = fs.readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8');
const pages = fs
  .readdirSync(OUT, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name.startsWith('gutter-cleaning-') && sitemap.includes(`<loc>https://wowgutters.co.uk/${d.name}/</loc>`))
  .map((d) => ({ slug: d.name, file: path.join(OUT, d.name, 'index.html') }))
  .filter((p) => fs.existsSync(p.file))
  .map((p) => {
    const w = words(fs.readFileSync(p.file, 'utf8'), p.slug);
    const phrases = new Set();
    for (let i = 0; i + 5 <= w.length; i++) phrases.add(w.slice(i, i + 5).join(' '));
    return { slug: p.slug, phrases };
  });

const seenIn = new Map();
for (const p of pages) for (const x of p.phrases) seenIn.set(x, (seenIn.get(x) || 0) + 1);

const rows = pages.map((a) => {
  let best = { score: 0, slug: '' };
  for (const b of pages) {
    if (a === b) continue;
    let same = 0;
    for (const x of a.phrases) if (b.phrases.has(x)) same++;
    const score = (2 * same) / (a.phrases.size + b.phrases.size || 1);
    if (score > best.score) best = { score, slug: b.slug };
  }
  const own = [...a.phrases].filter((x) => seenIn.get(x) === 1).length / (a.phrases.size || 1);
  return { slug: a.slug, words: a.phrases.size, score: best.score, with: best.slug, own };
});
rows.sort((x, y) => y.score - x.score);

fs.writeFileSync(
  REPORT,
  '\uFEFFPage,Most similar page,Similarity %,Text found on no other town page %,Phrases on page\n' +
    rows.map((r) => `/${r.slug}/,/${r.with}/,${Math.round(r.score * 100)},${Math.round(r.own * 100)},${r.words}`).join('\n') + '\n',
);
for (const r of rows.slice(0, 40)) console.log(`${r.score.toFixed(2)}  own ${r.own.toFixed(2)}  ${r.slug}  vs  ${r.with}`);
const n = (t) => rows.filter((r) => r.score > t).length;
console.log(`\n${rows.length} town pages in the sitemap. Above 0.90: ${n(0.9)}, above 0.85: ${n(0.85)}, above 0.70: ${n(0.7)}. Full list: ${REPORT}`);
