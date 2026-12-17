/**
 * Post-export: set <meta name="robots"> / <meta name="googlebot"> to "noindex, follow"
 * on every exported page matched by lib/index-policy.cjs.
 *
 * Runs on out/ after `next build`, so it covers every route that generates these pages
 * ([slug], gutter-cleaning-[slug], static folders) from one place.
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { isNoindexPolicyPath, isThinTemplatePath } = require('../lib/index-policy.cjs');

const OUT = join(process.cwd(), 'out');
const NOINDEX = 'noindex, follow';

function* indexFiles(dir) {
  for (const name of readdirSync(dir)) {
    if (name === '_next') continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* indexFiles(full);
    else if (name === 'index.html') yield full;
  }
}

function setRobotsMeta(html, name) {
  const re = new RegExp(`<meta\\s+name="${name}"\\s+content="[^"]*"\\s*/?>`, 'i');
  const tag = `<meta name="${name}" content="${NOINDEX}"/>`;
  if (re.test(html)) return html.replace(re, tag);
  return html.replace(/<head([^>]*)>/i, `<head$1>${tag}`);
}

/**
 * The same tags also live in Next's page data (inline in the HTML, and in the .txt files beside it).
 * If that still says "index, follow", React adds a second, conflicting tag when the page hydrates.
 */
function setRobotsInPageData(text) {
  return text.replace(
    /(\\?"name\\?":\\?"(?:robots|googlebot)\\?",\\?"content\\?":\\?")[^"\\]*/g,
    `$1${NOINDEX}`
  );
}

let thin = 0;
let outOfArea = 0;
for (const file of indexFiles(OUT)) {
  const rel = relative(OUT, file).split(sep).slice(0, -1).join('/');
  const urlPath = `/${rel}${rel ? '/' : ''}`;
  if (!isNoindexPolicyPath(urlPath)) continue;

  let html = readFileSync(file, 'utf8');
  html = setRobotsMeta(html, 'robots');
  html = setRobotsMeta(html, 'googlebot');
  writeFileSync(file, setRobotsInPageData(html));
  const dir = join(file, '..');
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.txt')) continue;
    const txt = join(dir, name);
    const before = readFileSync(txt, 'utf8');
    const after = setRobotsInPageData(before);
    if (after !== before) writeFileSync(txt, after);
  }

  if (isThinTemplatePath(urlPath)) thin++;
  else outOfArea++;
}

console.log(`apply-index-policy: noindex set on ${thin} thin template pages and ${outOfArea} out-of-area pages`);
