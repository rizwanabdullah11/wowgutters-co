/**
 * Birmingham focus (cannibalisation fix).
 *
 * Search Console showed 60+ of our pages appearing for "gutter cleaning birmingham", so
 * Google split the ranking between them. Suburb/district pages target their own place name
 * (e.g. "Gutter Cleaning Hall Green", not "Gutter Cleaning Hall Green Birmingham") and link
 * to ONE Birmingham hub with the anchor below.
 *
 * Option A — owner decision:
 *   /                             = THE page for "gutter cleaning birmingham" (the hub).
 *   /gutter-cleaning-birmingham/  = Birmingham districts & postcodes directory.
 * Every "gutter cleaning in Birmingham" link points at the homepage (/).
 */

export const BIRMINGHAM_HUB_PATH = '/';
/** The districts & postcodes page (secondary). Link to it with district/postcode wording, not the hub anchor. */
export const BIRMINGHAM_AREAS_PATH = '/gutter-cleaning-birmingham/';
export const BIRMINGHAM_HUB_ANCHOR = 'gutter cleaning in Birmingham';

/** Places whose name needs "Birmingham" to be understood (not the US places). */
const KEEP_SUFFIX_RE = /\b(hollywood|california)\s*,?\s+birmingham\b/i;

/**
 * "Gutter Cleaning Hall Green Birmingham" -> "Gutter Cleaning Hall Green".
 * "Gutter Cleaning Aston, Birmingham — B6" -> "Gutter Cleaning Aston — B6".
 * Leaves "Gutter Cleaning Birmingham" (the hub page) and non gutter-cleaning text alone.
 */
export function dropBirminghamSuffix(text: string): string {
  if (!text || KEEP_SUFFIX_RE.test(text)) return text;
  const m = text.match(/^(\s*gutter cleaning\s+(?:in\s+)?)(.+?)\s*,?\s+birmingham\b(.*)$/i);
  if (!m) return text;
  const place = m[2].trim();
  if (!place || /birmingham/i.test(place)) return text;
  // "Gutter Cleaning for Offices & Schools in Birmingham": the words before Birmingham are not a
  // place name, and dropping Birmingham would leave a dangling "in". Keep the text as written.
  if (/^(for|of|to)\b/i.test(place) || /\b(in|for|across|near|around|of|to|and|&)$/i.test(place)) return text;
  return `${m[1]}${place}${m[3]}`.replace(/\s+/g, ' ').trim();
}
