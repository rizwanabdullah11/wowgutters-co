# WOW Gutters – Google reviews on the website (Next.js)

The site shows real Google reviews in the HTML, so Google can read them. New reviews appear when the site rebuilds every day.

## 1. Get an API key (10 minutes)
1. Go to https://console.cloud.google.com, create a project called "WOW Gutters Website".
2. APIs & Services → Library → enable **Places API (New)**.
3. APIs & Services → Credentials → Create credentials → API key.
4. Edit the key → API restrictions → restrict to **Places API (New)**. (Leave application restriction as "None": the key is only used at build time on the server, never in the browser.)
5. Add a billing account (required by Google). One build a day stays tiny.

## 2. Get your Place ID (one time)
```
GOOGLE_PLACES_API_KEY=your_key node scripts/find-place-id.mjs
```
Copy the `id` for Wow Gutters Ltd (starts with `ChIJ`).

## 3. Add to the project
Copy these files into the repo:
- `lib/googleReviews.ts`
- `components/sections/GoogleReviews.tsx`
- `scripts/find-place-id.mjs`
- `.github/workflows/daily-reviews-rebuild.yml`

Create `.env.local` (do NOT commit it):
```
GOOGLE_PLACES_API_KEY=your_key
GOOGLE_PLACE_ID=ChIJxxxxxxxxxxxx
```

## 4. Show the reviews
Homepage – `app/home-screen/page.tsx`:
```tsx
import GoogleReviews from "@/components/sections/GoogleReviews";
// ...where the "What Customers Say" section is:
<GoogleReviews />
```
Town pages – `components/areas/CityGutterCleaningPage.tsx` (replace or sit under the Elfsight widget):
```tsx
<GoogleReviews heading={`What ${cityName} customers say about WOW Gutters Ltd`} />
```
Use whatever variable already holds the town name in that file.

## 5. Daily auto-update
Add these secrets in GitHub → Settings → Secrets and variables → Actions:
`GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`, `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`
(FTP details: Hostinger hPanel → Files → FTP Accounts.)
Then Actions → "Daily rebuild (Google reviews)" → Run workflow, to test.

## Check after deploy
- View source on the homepage: review text is in the HTML (not only inside Elfsight).
- "Rated 4.9★ on Google" shows, with no review count.
- Each review shows the reviewer's name with a link, plus "Reviews from Google".

## Rules built in
- Shows 4★ and 5★ reviews with text, newest first, max 5.
- No review count anywhere, no Review/AggregateRating schema.
- If the API fails, the section hides and the build still works.
- Reviews are fetched fresh on each build and never saved in the repo (Google's terms).

## Limit to know
Google's Places API returns up to 5 reviews, and Google chooses which ones. To show **every** review automatically, the site needs the Google Business Profile API (owner access, Google has to approve the request first).
