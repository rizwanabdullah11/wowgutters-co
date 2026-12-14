/**
 * Website reviews stored in Firebase Firestore (collection "siteReviews", project wowgutters-45f56).
 *
 * Uses the Firestore REST API with the public web API key instead of the Firebase SDK, so no
 * extra JavaScript is shipped. Security comes from the Firestore rules (firestore.rules):
 *   - anyone can CREATE a review with valid fields. It is saved with approved = true and shows on
 *     the website straight away (Dec 10 2026, owner decision: no approval step);
 *   - only reviews with approved = true can be READ, so the owner can HIDE a review by setting
 *     approved = false in the Firebase console, or delete it there;
 *   - nobody can edit or delete reviews from the website.
 * Reviews are also fetched once at build time, so they are in the static HTML that Google reads.
 *
 * Photos (Dec 10 2026): optional before/after photos, up to 3 of each. Firebase Storage is not
 * enabled on this project (it needs the Blaze plan), so each photo is shrunk in the browser
 * (lib/compressImage.ts) and saved as its own Firestore document in "siteReviewPhotos"
 * ({ kind, data: "data:image/jpeg;base64,...", createdAt }). The review keeps only the photo ids,
 * and the photos are loaded in the browser when a review card is shown.
 */

export type SiteReview = {
  id: string;
  name: string;
  area: string;
  rating: number;
  text: string;
  createdAt: string; // ISO date
  beforePhotoIds: string[];
  afterPhotoIds: string[];
  /** Photos copied from the customer's Google review (not labelled before/after). Dec 11 2026. */
  photoIds: string[];
};

export const MAX_PHOTOS_PER_KIND = 3;
/** Dec 11 2026: the popup has one "Photos" box (not before/after), up to this many. */
export const MAX_REVIEW_PHOTOS = 6;
const PHOTOS = 'siteReviewPhotos';

const PROJECT_ID = (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '').trim();
const API_KEY = (process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '').trim();
const COLLECTION = 'siteReviews';
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

export const siteReviewsEnabled = Boolean(PROJECT_ID && API_KEY);

type FsValue = {
  stringValue?: string;
  integerValue?: string;
  booleanValue?: boolean;
  timestampValue?: string;
  arrayValue?: { values?: FsValue[] };
};

function stringList(v?: FsValue, max = MAX_PHOTOS_PER_KIND): string[] {
  return (v?.arrayValue?.values ?? []).map((x) => x.stringValue ?? '').filter(Boolean).slice(0, max);
}
const toArray = (ids: string[]): FsValue => ({ arrayValue: ids.length ? { values: ids.map((id) => ({ stringValue: id })) } : {} });
type FsDoc = { name: string; fields?: Record<string, FsValue> };

function fromDoc(doc: FsDoc): SiteReview | null {
  const f = doc.fields || {};
  const rating = Number(f.rating?.integerValue ?? 0);
  const text = f.text?.stringValue ?? '';
  if (!text || rating < 1 || rating > 5) return null;
  return {
    id: doc.name.split('/').pop() || doc.name,
    name: f.name?.stringValue ?? 'Customer',
    area: f.area?.stringValue ?? '',
    rating,
    text,
    createdAt: f.createdAt?.timestampValue ?? '',
    beforePhotoIds: stringList(f.beforePhotoIds),
    afterPhotoIds: stringList(f.afterPhotoIds),
    photoIds: stringList(f.photoIds, 15),
  };
}

/** Visible reviews, newest first. Returns null if Firebase is not set up or the request fails. */
export async function fetchApprovedSiteReviews(limit = 1000): Promise<SiteReview[] | null> {
  if (!siteReviewsEnabled) return null;
  try {
    const res = await fetch(`${BASE}:runQuery?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: COLLECTION }],
          // The rules only allow reading visible reviews, so the query must ask for exactly those.
          where: { fieldFilter: { field: { fieldPath: 'approved' }, op: 'EQUAL', value: { booleanValue: true } } },
          // Dec 11 2026: 164 Google reviews imported, so read them all (was 200 / show 50).
          limit: 1000,
        },
      }),
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{ document?: FsDoc }>;
    return rows
      .map((r) => (r.document ? fromDoc(r.document) : null))
      .filter((r): r is SiteReview => r !== null)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, limit);
  } catch {
    return null;
  }
}

let countMemo: Promise<number | null> | null = null;
/** How many Google reviews are saved and visible, star-only ones included (one request per page view). */
export function fetchGoogleReviewCount(): Promise<number | null> {
  if (!siteReviewsEnabled) return Promise.resolve(null);
  const equals = (fieldPath: string, value: object) => ({ fieldFilter: { field: { fieldPath }, op: 'EQUAL', value } });
  countMemo ??= fetch(`${BASE}:runAggregationQuery?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredAggregationQuery: {
        aggregations: [{ alias: 'total', count: {} }],
        structuredQuery: {
          from: [{ collectionId: COLLECTION }],
          where: {
            compositeFilter: {
              op: 'AND',
              filters: [equals('approved', { booleanValue: true }), equals('source', { stringValue: 'google' })],
            },
          },
        },
      },
    }),
  })
    .then((r) => (r.ok ? r.json() : null))
    .then((rows) => Number(rows?.[0]?.result?.aggregateFields?.total?.integerValue) || null)
    .catch(() => null);
  return countMemo;
}

let buildMemo: Promise<SiteReview[]> | null = null;
/** For server components at build time: one Firestore request per build, shared by every page. */
export function getSiteReviewsForBuild(): Promise<SiteReview[]> {
  if (!buildMemo) buildMemo = fetchApprovedSiteReviews().then((r) => r ?? []);
  return buildMemo;
}

export type NewSiteReview = {
  name: string;
  area: string;
  rating: number;
  text: string;
  /** Compressed photos as data URLs (lib/compressImage.ts). */
  photos?: string[];
  beforePhotos?: string[];
  afterPhotos?: string[];
};

async function savePhoto(kind: 'before' | 'after' | 'photo', data: string): Promise<string> {
  const res = await fetch(`${BASE}/${PHOTOS}?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        kind: { stringValue: kind },
        data: { stringValue: data },
        createdAt: { timestampValue: new Date().toISOString() },
      },
    }),
  });
  if (!res.ok) {
    console.warn('[siteReviews] Firestore rejected a photo:', res.status, await res.text().catch(() => ''));
    throw new Error('Sorry, one of your photos could not be uploaded. Try a different photo or send the review without it.');
  }
  const doc = (await res.json()) as FsDoc;
  return doc.name.split('/').pop() as string;
}

const photoCache = new Map<string, Promise<string | null>>();
/** A review photo as a data URL, or null if it cannot be loaded. Cached per page view. */
export function fetchSitePhoto(id: string): Promise<string | null> {
  if (!photoCache.has(id)) {
    photoCache.set(
      id,
      fetch(`${BASE}/${PHOTOS}/${encodeURIComponent(id)}?key=${API_KEY}`)
        .then((r) => (r.ok ? (r.json() as Promise<FsDoc>) : null))
        .then((d) => d?.fields?.data?.stringValue ?? null)
        .catch(() => null)
    );
  }
  return photoCache.get(id)!;
}

/** Saves a review (visible straight away) and returns it. Throws a readable message on failure. */
export async function submitSiteReview(input: NewSiteReview): Promise<SiteReview> {
  if (!siteReviewsEnabled) throw new Error('Reviews are not set up yet. Please try again later.');
  const createdAt = new Date().toISOString();
  const review = {
    name: input.name.trim(),
    area: input.area.trim(),
    rating: Math.round(input.rating),
    text: input.text.trim(),
  };
  const before = (input.beforePhotos ?? []).slice(0, MAX_PHOTOS_PER_KIND);
  const after = (input.afterPhotos ?? []).slice(0, MAX_PHOTOS_PER_KIND);
  const beforePhotoIds = await Promise.all(before.map((d) => savePhoto('before', d)));
  const afterPhotoIds = await Promise.all(after.map((d) => savePhoto('after', d)));
  const plain = (input.photos ?? []).slice(0, MAX_REVIEW_PHOTOS);
  const photoIds = await Promise.all(plain.map((d) => savePhoto('photo', d)));
  // Seed the cache so the new review shows its photos without downloading them again.
  before.forEach((d, i) => photoCache.set(beforePhotoIds[i], Promise.resolve(d)));
  after.forEach((d, i) => photoCache.set(afterPhotoIds[i], Promise.resolve(d)));
  plain.forEach((d, i) => photoCache.set(photoIds[i], Promise.resolve(d)));
  const res = await fetch(`${BASE}/${COLLECTION}?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        name: { stringValue: review.name },
        area: { stringValue: review.area },
        rating: { integerValue: String(review.rating) },
        text: { stringValue: review.text },
        approved: { booleanValue: true },
        createdAt: { timestampValue: createdAt },
        beforePhotoIds: toArray(beforePhotoIds),
        afterPhotoIds: toArray(afterPhotoIds),
        photoIds: toArray(photoIds),
      },
    }),
  });
  if (!res.ok) {
    // 403 = the review broke a Firestore rule (or the rules were changed in the Firebase console).
    console.warn('[siteReviews] Firestore rejected the review:', res.status, await res.text().catch(() => ''));
    throw new Error('Sorry, your review could not be sent. Please try again.');
  }
  const doc = (await res.json()) as FsDoc;
  return { id: doc.name?.split('/').pop() || createdAt, createdAt, ...review, beforePhotoIds, afterPhotoIds, photoIds };
}
