/**
 * Search Console-backed service consolidation (August 2026).
 *
 * These pages either duplicated a stronger service intent or had no search
 * demand after a full discovery window. Keep this map shared by Next.js
 * redirects and relationship normalization so internal links never rely on
 * a redirect and every retired URL resolves directly to a live page.
 */
export const RETIRED_SERVICE_DESTINATIONS = {
  "unwanted-cars-brisbane": "/car-removal-brisbane",
  "used-cars-brisbane": "/sell-my-car-brisbane",
  "old-cars-brisbane": "/scrap-car-removal-brisbane",
  "junk-cars-brisbane": "/scrap-car-removal-brisbane",
  "accident-cars-brisbane": "/damaged-cars-brisbane",
  "insurance-write-off-cars-brisbane": "/damaged-cars-brisbane",
  "sell-toyota-corolla-brisbane": "/",
  "sell-holden-commodore-brisbane": "/",
  "sell-ford-falcon-brisbane": "/",
  "sell-ford-ranger-brisbane": "/",
  "sell-toyota-landcruiser-brisbane": "/",
  // 8 December 2026: "cash-for-cars-brisbane" is no longer in this map. The
  // exact-match service page was folded into the homepage in October 2026,
  // and in November the homepage stopped leading with that phrase (it
  // supports /sell-my-car-brisbane with the written-offer angle), which left
  // no Caraway page answering the query. The owner asked for one dedicated
  // page, so /cash-for-cars-brisbane is a live service again (see
  // src/data/services.ts) and must not redirect.
  //
  // 17 December 2026: the owner made the homepage the lead page for "cash for
  // cars Brisbane" (H1, title, description). /cash-for-cars-brisbane stays
  // live as the detail page behind it ("Cash for Cars in Brisbane — What We
  // Buy and How We Pay") and no longer leads with the exact phrase, so the
  // two pages do not compete. Link text with the exact phrase points at "/".
} as const;

export type RetiredServiceSlug = keyof typeof RETIRED_SERVICE_DESTINATIONS;

/**
 * Live service slug for a (possibly retired) slug. A service folded into the
 * homepage has no service slug, so it resolves to an empty string that never
 * matches a live service.
 */
export function canonicalServiceSlug(slug: string): string {
  const destination =
    RETIRED_SERVICE_DESTINATIONS[slug as RetiredServiceSlug];

  return destination?.slice(1) ?? slug;
}
