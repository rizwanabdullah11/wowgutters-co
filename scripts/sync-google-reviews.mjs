/**
 * Dec 14 2026: copies new Google reviews into Firebase ("siteReviews"), so the website shows them.
 * Runs every hour from .github/workflows/sync-google-reviews.yml. Setup steps: README.md.
 *
 * Source: Google Business Profile Reviews API (owner login, returns every review). Not the Places
 * API: it returns 5 reviews at most and its terms do not allow storing review text.
 *
 *   node scripts/sync-google-reviews.mjs            save new and edited reviews
 *   node scripts/sync-google-reviews.mjs --dry-run  only show what would change
 *
 * - Reviews added by hand before this sync existed are matched by name and text (or date), never added twice.
 * - A review hidden in Firebase (approved = false) stays hidden.
 * - Every star rating is saved. Star-only reviews (no text) are saved too, so Firebase has the same
 *   number of reviews as Google, but the website only shows reviews with text.
 * - A review that is no longer on Google is hidden here (approved = false, removedFromGoogle = true),
 *   not deleted, and shown again if Google brings it back.
 */
import fs from 'node:fs';

const DRY = process.argv.includes('--dry-run');
const LOCAL_ENV = '.env.google-reviews';
const MAX_PHOTOS = 15; // lib/siteReviews.ts reads up to 15 per review
/** The owner's own account: not a customer review. */
const OWNER_NAMES = ['rizwan abdullah'];
/** More than this missing from Google in one run looks like a Google fault: hide nothing and fail. */
const MAX_HIDDEN_PER_RUN = 10;

function env(name) {
  if (process.env[name]) return process.env[name].trim();
  if (!fs.existsSync(LOCAL_ENV)) return '';
  const m = fs.readFileSync(LOCAL_ENV, 'utf8').match(new RegExp(`^${name}=(.*)$`, 'm'));
  return m ? m[1].trim() : '';
}

const PROJECT = env('FIREBASE_PROJECT_ID') || 'wowgutters-45f56';
const DB = `projects/${PROJECT}/databases/(default)/documents`;
const FIRESTORE = `https://firestore.googleapis.com/v1/${DB}`;

async function call(label, url, options) {
  const res = await fetch(url, { ...options, signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`${label} failed (${res.status}): ${(await res.text()).slice(0, 400)}`);
  return res.json();
}

async function accessToken() {
  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    client_id: env('GOOGLE_OAUTH_CLIENT_ID'),
    client_secret: env('GOOGLE_OAUTH_CLIENT_SECRET'),
    refresh_token: env('GOOGLE_OAUTH_REFRESH_TOKEN'),
  });
  return (await call('Google login', 'https://oauth2.googleapis.com/token', { method: 'POST', body })).access_token;
}

async function googleReviews(headers) {
  const location = env('GOOGLE_LOCATION_ID').replace(/^locations\//, '');
  const all = [];
  let pageToken = '';
  do {
    const q = new URLSearchParams({ pageSize: '50', orderBy: 'updateTime desc', ...(pageToken && { pageToken }) });
    const page = await call(
      'Google reviews',
      `https://businessprofilereviews.googleapis.com/v1alpha/locations/${location}/reviews?${q}`,
      { headers },
    );
    all.push(...(page.reviews ?? []));
    pageToken = page.nextPageToken ?? '';
  } while (pageToken);
  if (all.length === 0) throw new Error('Google returned no reviews. Check GOOGLE_LOCATION_ID and that the profile is verified.');
  return all;
}

async function savedReviews(headers) {
  const rows = await call('Firebase read', `${FIRESTORE}:runQuery`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'siteReviews' }] } }),
  });
  return rows
    .filter((r) => r.document)
    .map(({ document: { name, fields: f = {} } }) => ({
      id: name.split('/').pop(),
      source: f.source?.stringValue ?? '',
      googleReviewId: f.googleReviewId?.stringValue ?? '',
      googleUpdateTime: f.googleUpdateTime?.stringValue ?? '',
      approved: f.approved?.booleanValue ?? false,
      removedFromGoogle: f.removedFromGoogle?.booleanValue ?? false,
      name: f.name?.stringValue ?? '',
      text: f.text?.stringValue ?? '',
      createdAt: f.createdAt?.timestampValue ?? '',
    }));
}

/** Google can send "translation (Original) real text": keep what the customer wrote. */
const cleanText = (t = '') => {
  const original = t.split('(Original)')[1];
  return (original ?? t.split('(Translated by Google)')[0]).trim();
};
const key = (s) => s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

/** A review imported by hand before this sync existed (no Google id saved on it yet). */
function findImported(saved, { name, text, createTime }) {
  const sameName = saved.filter((s) => s.source === 'google' && !s.googleReviewId && key(s.name) === key(name));
  const start = key(text).slice(0, 40);
  const twoDays = 2 * 24 * 60 * 60 * 1000;
  return (
    sameName.find((s) => key(s.text).slice(0, 40) === start) ??
    sameName.find((s) => Math.abs(new Date(s.createdAt) - new Date(createTime)) <= twoDays) // text edited since
  );
}

/** Download, shrink to a JPEG data URL under the 500,000 character limit, and save each photo. */
async function savePhotos(reviewId, items, headers) {
  const photos = (items ?? []).filter((m) => m.thumbnailUrl && !m.videoUrl).slice(0, MAX_PHOTOS);
  if (photos.length === 0) return [];
  const { default: sharp } = await import('sharp');
  const ids = [];
  for (const [i, item] of photos.entries()) {
    try {
      const url = item.thumbnailUrl.replace(/=[^=/]*$/, '') + '=s1280';
      const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
      if (!res.ok) throw new Error(`download ${res.status}`);
      const original = Buffer.from(await res.arrayBuffer());
      let data = '';
      for (const [size, quality] of [[1280, 78], [1120, 72], [960, 66], [800, 60], [640, 55]]) {
        const jpg = await sharp(original)
          .rotate()
          .resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true })
          .jpeg({ quality })
          .toBuffer();
        data = `data:image/jpeg;base64,${jpg.toString('base64')}`;
        if (data.length <= 450_000) break;
      }
      const id = `${reviewId}-${i + 1}`;
      await call('Firebase photo', `${FIRESTORE}/siteReviewPhotos/${id}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({
          fields: {
            kind: { stringValue: 'photo' },
            data: { stringValue: data },
            createdAt: { timestampValue: new Date().toISOString() },
            source: { stringValue: 'google' },
          },
        }),
      });
      ids.push(id);
    } catch (err) {
      console.warn(`  photo ${i + 1} skipped: ${err.message}`); // a bad photo must not lose the review
    }
  }
  return ids;
}

async function createReview(id, review, headers) {
  const photoIds = await savePhotos(id, review.photos, headers);
  const list = (ids) => ({ arrayValue: ids.length ? { values: ids.map((v) => ({ stringValue: v })) } : {} });
  // exists=false: never overwrite a review that is already saved.
  await call('Firebase save', `${FIRESTORE}/siteReviews/${id}?currentDocument.exists=false`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({
      fields: {
        name: { stringValue: review.name },
        area: { stringValue: '' },
        rating: { integerValue: String(review.rating) },
        text: { stringValue: review.text },
        approved: { booleanValue: true },
        createdAt: { timestampValue: review.createTime },
        beforePhotoIds: list([]),
        afterPhotoIds: list([]),
        photoIds: list(photoIds),
        source: { stringValue: 'google' },
        googleReviewId: { stringValue: review.googleId },
        googleUpdateTime: { stringValue: review.updateTime },
      },
    }),
  });
  return photoIds.length;
}

/** Changes only the listed fields, so "approved", the area and the photos stay as they are. */
async function updateReview(id, fields, headers) {
  const mask = Object.keys(fields).map((f) => `updateMask.fieldPaths=${f}`).join('&');
  await call('Firebase update', `${FIRESTORE}/siteReviews/${id}?${mask}&currentDocument.exists=true`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({ fields }),
  });
}

async function main() {
  const missing = ['GOOGLE_OAUTH_CLIENT_ID', 'GOOGLE_OAUTH_CLIENT_SECRET', 'GOOGLE_OAUTH_REFRESH_TOKEN', 'GOOGLE_LOCATION_ID'].filter((n) => !env(n));
  if (missing.length) throw new Error(`Missing ${missing.join(', ')}. Run: node scripts/google-reviews-login.mjs (see README.md)`);

  const headers = {
    Authorization: `Bearer ${await accessToken()}`,
    'Content-Type': 'application/json',
    'x-goog-user-project': PROJECT,
  };
  const [google, saved] = await Promise.all([googleReviews(headers), savedReviews(headers)]);
  const byGoogleId = new Map(saved.filter((s) => s.googleReviewId).map((s) => [s.googleReviewId, s]));
  const count = { added: 0, linked: 0, updated: 0, hidden: 0, shownAgain: 0, skipped: 0, failed: 0 };
  const onGoogle = new Set(); // Firebase ids of saved reviews that are still on Google

  for (const r of google) {
    const review = {
      googleId: r.reviewId,
      name: (r.reviewer?.displayName ?? 'Google user').trim(),
      rating: r.starRating,
      text: cleanText(r.comment),
      createTime: r.createTime,
      updateTime: r.updateTime ?? r.createTime,
      photos: r.reviewMediaItems,
    };
    const validRating = Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5;
    if (!review.googleId || !validRating || OWNER_NAMES.includes(review.name.toLowerCase())) {
      count.skipped++;
      continue;
    }
    try {
      const known = byGoogleId.get(review.googleId);
      if (known) {
        onGoogle.add(known.id);
        if (known.removedFromGoogle) {
          console.log(`back on Google: ${review.name}`);
          if (!DRY) await updateReview(known.id, { approved: { booleanValue: true }, removedFromGoogle: { booleanValue: false } }, headers);
          count.shownAgain++;
        }
        if (known.googleUpdateTime === review.updateTime) continue;
        console.log(`edited on Google: ${review.name}`);
        if (!DRY) {
          await updateReview(known.id, {
            name: { stringValue: review.name },
            text: { stringValue: review.text },
            rating: { integerValue: String(review.rating) },
            googleUpdateTime: { stringValue: review.updateTime },
          }, headers);
        }
        count.updated++;
        continue;
      }
      const imported = findImported(saved, review);
      if (imported) {
        onGoogle.add(imported.id);
        if (!DRY) {
          await updateReview(imported.id, {
            googleReviewId: { stringValue: review.googleId },
            googleUpdateTime: { stringValue: review.updateTime },
          }, headers);
        }
        imported.googleReviewId = review.googleId;
        count.linked++;
        continue;
      }
      console.log(`new: ${review.name}, ${review.rating} stars, ${review.createTime.slice(0, 10)}`);
      if (!DRY) {
        const photos = await createReview(`google-${review.googleId.replace(/[^\w-]/g, '_')}`, review, headers);
        if (photos) console.log(`  ${photos} photo(s) saved`);
      }
      count.added++;
    } catch (err) {
      count.failed++;
      console.error(`${review.name}: ${err.message}`);
    }
  }

  // Only after every Google review was handled without an error.
  const gone = saved.filter((s) => s.source === 'google' && s.approved && !onGoogle.has(s.id));
  if (gone.length && count.failed === 0) {
    if (gone.length > MAX_HIDDEN_PER_RUN) {
      count.failed++;
      console.error(`${gone.length} saved reviews are missing from Google, which looks wrong. None were hidden. Check the Google profile.`);
    } else {
      for (const s of gone) {
        console.log(`no longer on Google, hidden: ${s.name}`);
        if (!DRY) await updateReview(s.id, { approved: { booleanValue: false }, removedFromGoogle: { booleanValue: true } }, headers);
        count.hidden++;
      }
    }
  }
  console.log(`${DRY ? 'DRY RUN, nothing saved. ' : ''}Google: ${google.length} reviews.`, JSON.stringify(count));
  if (count.failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(`sync-google-reviews: ${err.message}`);
  process.exitCode = 1;
});
