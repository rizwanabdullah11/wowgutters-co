// scripts/find-place-id.mjs
// Run ONCE to get your Google Place ID:
//   GOOGLE_PLACES_API_KEY=your_key node scripts/find-place-id.mjs
// (Windows PowerShell:  $env:GOOGLE_PLACES_API_KEY="your_key"; node scripts/find-place-id.mjs)
// Copy the "id" for Wow Gutters Ltd (starts with "ChIJ") into GOOGLE_PLACE_ID.

const key = process.env.GOOGLE_PLACES_API_KEY;
if (!key) {
  console.error("Set GOOGLE_PLACES_API_KEY first.");
  process.exit(1);
}

const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": key,
    "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress",
  },
  body: JSON.stringify({ textQuery: "Wow Gutters Ltd, 38 Ryland St, Birmingham B16 8DD", regionCode: "GB" }),
});

const data = await res.json();
if (!res.ok) {
  console.error(data);
  process.exit(1);
}
for (const p of data.places ?? []) {
  console.log(`${p.displayName?.text} | ${p.formattedAddress} | id: ${p.id}`);
}
