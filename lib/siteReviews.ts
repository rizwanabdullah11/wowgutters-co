/**
 * Website reviews stored in Firebase Firestore (collection "siteReviews").
 *
 * Uses the Firestore REST API with the public web API key instead of the Firebase SDK, so no
 * extra JavaScript is shipped. Security comes from the Firestore rules in firestore.rules:
 *   - anyone can CREATE a review, but only with approved = false and valid fields;
 *   - only reviews with approved = true can be READ;
 *   - nobody can edit or delete from the website.
 * The owner approves a review by setting approved = true in the Firebase console.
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

/** Approved reviews, newest first. Returns [] if Firebase is not set up or the request fails. */
export async function fetchApprovedSiteReviews(limit = 30): Promise<SiteReview[]> {
  if (!siteReviewsEnabled) return [];
  try {
    const res = await fetch(`${BASE}:runQuery?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: COLLECTION }],
          // The rules only allow reading approved reviews, so the query must ask for exactly those.
          where: { fieldFilter: { field: { fieldPath: 'approved' }, op: 'EQUAL', value: { booleanValue: true } } },
          limit: 100,
        },
      }),
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{ document?: FsDoc }>;
    return rows
      .map((r) => (r.document ? fromDoc(r.document) : null))
      .filter((r): r is SiteReview => r !== null)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, limit);
  } catch {
    return [];
  }
}

export type NewSiteReview = { name: string; area: string; rating: number; text: string };

/** Saves a review as "waiting for approval". Throws with a readable message on failure. */
export async function submitSiteReview(input: NewSiteReview): Promise<void> {
  if (!siteReviewsEnabled) throw new Error('Reviews are not set up yet. Please try again later.');
  const res = await fetch(`${BASE}/${COLLECTION}?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        name: { stringValue: input.name.trim() },
        area: { stringValue: input.area.trim() },
        rating: { integerValue: String(Math.round(input.rating)) },
        text: { stringValue: input.text.trim() },
        approved: { booleanValue: false },
        createdAt: { timestampValue: new Date().toISOString() },
      },
    }),
  });
  if (!res.ok) {
    // 403 = the Firestore rules in firestore.rules are not published in the Firebase console.
    console.warn('[siteReviews] Firestore rejected the review:', res.status, await res.text().catch(() => ''));
    throw new Error('Sorry, your review could not be sent. Please try again.');
  }
}
