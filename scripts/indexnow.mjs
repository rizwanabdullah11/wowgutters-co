/**
 * Tells Bing (and so ChatGPT, Copilot and DuckDuckGo) which pages changed. Run AFTER uploading out/.
 *
 *   npm run indexnow -- gutter-cleaning-solihull/ blog/gutter-cleaning-cost-guide/ llms.txt
 *   npm run indexnow            (homepage only)
 *
 * The key is public by design: IndexNow reads it from https://wowgutters.co.uk/<key>.txt (public/<key>.txt).
 */
const KEY = 'f0064d99f961695d6bef3ea6c78a7488';
const HOST = 'wowgutters.co.uk';
const keyLocation = `https://${HOST}/${KEY}.txt`;

const args = process.argv.slice(2);
// Git Bash rewrites "/path/" into "C:/Program Files/Git/path/"; stop rather than send a wrong URL.
const bad = args.filter((a) => /^[a-z]:/i.test(a));
if (bad.length) {
  console.error(`IndexNow: leave out the first slash, e.g. gutter-cleaning-solihull/ (got ${bad[0]})`);
  process.exit(1);
}
const urlList = (args.length ? args : ['/']).map((p) => `https://${HOST}/${p.replace(/^\/+/, '')}`);

const live = await fetch(keyLocation).then((r) => (r.ok ? r.text() : '')).catch(() => '');
// exitCode, not process.exit(): exiting straight after fetch crashes Node on Windows.
if (live.trim() !== KEY) {
  console.error(`IndexNow: ${keyLocation} is not live yet. Upload out/ first, then run this again. Nothing was sent.`);
  process.exitCode = 1;
} else {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
  });
  console.log(`IndexNow: ${res.status}`);
  urlList.forEach((u) => console.log(`  ${u}`));
  if (!res.ok) {
    console.error(await res.text());
    process.exitCode = 1;
  }
}
