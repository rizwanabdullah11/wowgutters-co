// lib/googleReviews.ts
// Fetches WOW Gutters Ltd Google reviews at BUILD TIME (works with `output: 'export'`).
// The API key is only used during `next build`, so it never reaches the browser.
//
// Google Places API (New) returns up to 5 reviews per request (Google picks them).
// A daily rebuild (see .github/workflows/daily-reviews-rebuild.yml) pulls in new ones.
// Reviews are NOT stored in the repo: Google's terms don't allow caching review content.

export type GoogleReview = {
  id: string;
  authorName: string;
  authorUrl?: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  relativeTime: string; // e.g. "2 weeks ago"
  publishTime?: string; // ISO date
  reviewUrl?: string;
};

export type GoogleReviewsData = {
  rating: number | null; // overall rating, e.g. 4.9
  mapsUrl: string | null; // link to the Google Business Profile
  reviews: GoogleReview[];
};

type PlacesReview = {
  name: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  publishTime?: string;
  googleMapsUri?: string;
};

const EMPTY: GoogleReviewsData = { rating: null, mapsUrl: null, reviews: [] };

export async function getGoogleReviews(options?: {
  minRating?: number; // default 4: only show 4★ and 5★ reviews
  limit?: number; // default 5 (Google returns max 5)
}): Promise<GoogleReviewsData> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  const minRating = options?.minRating ?? 4;
  const limit = options?.limit ?? 5;

  if (!apiKey || !placeId) {
    console.warn("[googleReviews] GOOGLE_PLACES_API_KEY or GOOGLE_PLACE_ID missing: reviews section hidden.");
    return EMPTY;
  }

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}?languageCode=en-GB&regionCode=GB`, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        // Never request userRatingCount: brand rule is "Rated 4.9★ on Google" only, no review count.
        "X-Goog-FieldMask": "rating,googleMapsUri,reviews",
      },
      cache: "force-cache",
    });

    if (!res.ok) {
      console.warn(`[googleReviews] Places API ${res.status}: ${await res.text()}`);
      return EMPTY; // never break the build because of reviews
    }

    const data: { rating?: number; googleMapsUri?: string; reviews?: PlacesReview[] } = await res.json();

    const reviews: GoogleReview[] = (data.reviews ?? [])
      .map((r) => ({
        id: r.name,
        authorName: r.authorAttribution?.displayName ?? "Google user",
        authorUrl: r.authorAttribution?.uri,
        authorPhoto: r.authorAttribution?.photoUri,
        rating: r.rating ?? 0,
        text: (r.originalText?.text ?? r.text?.text ?? "").trim(),
        relativeTime: r.relativePublishTimeDescription ?? "",
        publishTime: r.publishTime,
        reviewUrl: r.googleMapsUri,
      }))
      .filter((r) => r.rating >= minRating && r.text.length > 0)
      .sort((a, b) => (b.publishTime ?? "").localeCompare(a.publishTime ?? "")) // newest first
      .slice(0, limit);

    return {
      rating: typeof data.rating === "number" ? Math.round(data.rating * 10) / 10 : null,
      mapsUrl: data.googleMapsUri ?? null,
      reviews,
    };
  } catch (err) {
    console.warn("[googleReviews] fetch failed:", err);
    return EMPTY;
  }
}
