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
 */

export type SiteReview = {
  id: string;
  name: string;
  area: string;
  rating: number;
  text: string;
  createdAt: string; // ISO date
};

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
};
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
  };
}

/** Visible reviews, newest first. Returns null if Firebase is not set up or the request fails. */
export async function fetchApprovedSiteReviews(limit = 50): Promise<SiteReview[] | null> {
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
          limit: 200,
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

let buildMemo: Promise<SiteReview[]> | null = null;
/** For server components at build time: one Firestore request per build, shared by every page. */
export function getSiteReviewsForBuild(): Promise<SiteReview[]> {
  if (!buildMemo) buildMemo = fetchApprovedSiteReviews().then((r) => r ?? []);
  return buildMemo;
}

export type NewSiteReview = { name: string; area: string; rating: number; text: string };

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
      },
    }),
  });
  if (!res.ok) {
    // 403 = the review broke a Firestore rule (or the rules were changed in the Firebase console).
    console.warn('[siteReviews] Firestore rejected the review:', res.status, await res.text().catch(() => ''));
    throw new Error('Sorry, your review could not be sent. Please try again.');
  }
  const doc = (await res.json()) as FsDoc;
  return { id: doc.name?.split('/').pop() || createdAt, createdAt, ...review };
}
