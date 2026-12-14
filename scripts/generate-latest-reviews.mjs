/**
 * Dec 11 2026: saves the newest 3 website reviews (Firebase "siteReviews") plus the number of
 * Google reviews to constants/latestReviews.generated.json. components/sections/LatestReviewsStrip.tsx
 * imports that file, so the reviews strip under every hero is in the static HTML, including pages
 * that are client components. If Firebase cannot be reached, the existing file is kept.
 */
import fs from 'fs';

function env(name) {
  if (process.env[name]) return process.env[name].trim();
  for (const f of ['.env.production', '.env.local', '.env']) {
    if (!fs.existsSync(f)) continue;
    const m = fs.readFileSync(f, 'utf8').match(new RegExp(`^${name}\\s*=\\s*"?([^"\\r\\n]*)"?`, 'm'));
    if (m) return m[1].trim();
  }
  return '';
}

const OUT = 'constants/latestReviews.generated.json';
const P = env('NEXT_PUBLIC_FIREBASE_PROJECT_ID');
const K = env('NEXT_PUBLIC_FIREBASE_API_KEY');
const list = (v, max) => (v?.arrayValue?.values ?? []).map((x) => x.stringValue).filter(Boolean).slice(0, max);

try {
  if (!P || !K) throw new Error('Firebase env vars not set');
  const res = await fetch(`https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents:runQuery?key=${K}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'siteReviews' }],
        where: { fieldFilter: { field: { fieldPath: 'approved' }, op: 'EQUAL', value: { booleanValue: true } } },
        limit: 1000,
      },
    }),
  });
  if (!res.ok) throw new Error(`Firestore ${res.status}`);
  const docs = (await res.json()).filter((r) => r.document);
  // Star-only Google reviews count too, so the number matches the Google listing.
  const googleTotal = docs.filter((r) => r.document.fields?.source?.stringValue === 'google').length;
  const all = docs
    .map(({ document: d }) => {
      const f = d.fields || {};
      return {
        id: d.name.split('/').pop(),
        name: f.name?.stringValue ?? 'Customer',
        area: f.area?.stringValue ?? '',
        rating: Number(f.rating?.integerValue ?? 0),
        text: f.text?.stringValue ?? '',
        createdAt: f.createdAt?.timestampValue ?? '',
        beforePhotoIds: list(f.beforePhotoIds, 3),
        afterPhotoIds: list(f.afterPhotoIds, 3),
        photoIds: list(f.photoIds, 15),
      };
    })
    .filter((r) => r.text && r.rating >= 1 && r.rating <= 5)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const data = { googleTotal, reviews: all.slice(0, 3) };
  fs.writeFileSync(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(`generate-latest-reviews: ${googleTotal} Google reviews, ${all.length} with text, newest: ${data.reviews.map((r) => r.name).join(', ')}`);
} catch (err) {
  if (!fs.existsSync(OUT)) fs.writeFileSync(OUT, JSON.stringify({ googleTotal: 0, reviews: [] }, null, 2) + '\n');
  console.warn(`generate-latest-reviews: kept existing file (${err.message})`);
}
