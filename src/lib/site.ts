/** Canonical public site origin (matches the live production redirect target). */
export const SITE_URL = "https://caraway.au";

/** Shared identity fields for route-level Open Graph metadata. Next replaces
 * nested metadata objects, so child routes spread these values explicitly. */
export const OPEN_GRAPH_DEFAULTS = {
  siteName: "Caraway",
  locale: "en_AU",
} as const;

/** Literal description of the shared flatbed social image. */
export const SHARED_PICKUP_IMAGE_ALT =
  "Silver sedan being transported on a flatbed truck";

/** Centralised business contact details — import these instead of hard-coding. */
export const BUSINESS = {
  name: "Caraway",
  legalName: "Mehdi Emir",
  businessStructure: "Sole trader",
  abn: "62 351 619 456",
  abrUrl: "https://abr.business.gov.au/ABN/View?abn=62351619456",
  foundingYear: 2025,
  founder: "Mehdi Emir",
  phoneDisplay: "0481 438 444",
  phoneE164: "+61481438444",
  phoneTel: "tel:0481438444",
  email: "info@caraway.au",
  emailHref: "mailto:info@caraway.au",
  /** City-level contact location. Exact vehicle pickup details are agreed
   *  for each accepted job rather than inferred from this label. */
  addressSuburb: "Brisbane",
  addressState: "QLD",
  addressFormatted: "Brisbane, QLD",
  /** Metro label — used with "Greater …" service-area copy. */
  location: "Brisbane, QLD",
  locationDetail: "Including Logan, Ipswich, Moreton Bay & Redlands",
  googleBusinessUrl: "https://www.google.com/maps?cid=2357564394766220919",
  /** Official Google Maps writeAReviewUri for the same listing/CID. */
  googleReviewUrl:
    "https://www.google.com/maps/place//data=!4m3!3m2!1s0x6b9145f7c7992573:0x20b7c0537d263e77!12e1",
} as const;

/**
 * City-level coordinates for Brisbane, matching the city-level address above.
 * Caraway collects vehicles rather than receiving them, so this is the centre
 * of the service area, NOT a storefront a customer can visit — which is why no
 * streetAddress is published alongside it.
 */
export const BUSINESS_GEO = {
  latitude: -27.4698,
  longitude: 153.0251,
} as const;

/**
 * Regions named in the public service-area copy. Kept here so the JSON-LD
 * areaServed and the on-page wording cannot drift apart.
 */
export const SERVICE_AREA_NAMES = [
  "Brisbane",
  "Logan",
  "Ipswich",
  "Moreton Bay",
  "Redlands",
] as const;

/**
 * Published trading hours, mirrored into JSON-LD as openingHoursSpecification.
 *
 * These must stay identical to the hours on the Google Business Profile. Where
 * the two disagree, Google treats the listing as the authority and the mismatch
 * costs trust — so change both together, or neither. 24-hour times, because
 * schema.org expects ISO 8601 and "8am" is not valid there.
 */
export const OPENING_HOURS: ReadonlyArray<{
  dayOfWeek: readonly string[];
  opens: string;
  closes: string;
}> = [
  {
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
];

export const PRICE_RANGE_LABEL = "Free instant quote";

export const LEGAL_DATE_ISO = {
  privacyLastUpdated: "2026-09-05",
  termsLastUpdated: "2026-12-17",
} as const;

const LEGAL_MONTH_LABELS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function legalDateLabel(iso: string): string {
  const [year, month] = iso.split("-");
  const monthLabel = LEGAL_MONTH_LABELS[Number(month) - 1];
  return monthLabel && year ? `${monthLabel} ${year}` : iso;
}

export const LEGAL_DATES = {
  privacyLastUpdated: legalDateLabel(LEGAL_DATE_ISO.privacyLastUpdated),
  termsLastUpdated: legalDateLabel(LEGAL_DATE_ISO.termsLastUpdated),
} as const;

/** The date the current content was deployed / last structurally changed.
 *  Shared by sitemap and JSON-LD so `dateModified` stays stable across
 *  builds instead of drifting to "today" on every deploy. */
export const CONTENT_DEPLOY_DATE = "2026-04-15";

/** Homepage title, H1, and schema names last retargeted on 17 December 2026:
 *  the homepage now leads the site for "cash for cars Brisbane".
 *  /car-removal-brisbane keeps "car removal Brisbane" and
 *  /sell-my-car-brisbane keeps "sell my car Brisbane". */
export const HOME_CONTENT_UPDATED = "2026-12-17";

/** About-page identity copy, metadata, and primary-image schema last reviewed. */
export const ABOUT_CONTENT_UPDATED = "2026-12-17";

/** FAQ metadata, primary heading, and collection/payment wording last reviewed. */
export const FAQ_CONTENT_UPDATED = "2026-12-17";

/** /how-it-works was rewritten with page-unique content in July 2026 after
 *  GSC clustered it as a duplicate of the homepage ("Google chose different
 *  canonical than user"). Shared by the sitemap entry and the page's
 *  WebPage.dateModified so the recrawl signal is honest and consistent. */
export const HOW_IT_WORKS_CONTENT_UPDATED = "2026-12-17";

/** Blog category metadata, summaries, and structured-data template last updated. */
export const BLOG_CATEGORY_CONTENT_UPDATED = "2026-08-30";

/** Service hub last retitled on 17 December 2026 (cash for cars and car removal). */
export const SERVICES_CONTENT_UPDATED = "2026-12-17";

/** Location hub last retitled on 17 December 2026 (cash for cars and car removal areas). */
export const LOCATIONS_CONTENT_UPDATED = "2026-12-17";

/** Official-data resource first published from its fixed source-audited inputs. */
export const VEHICLE_DATA_CONTENT_PUBLISHED = "2026-08-10";

/** Official-data resource page copy and presentation last materially updated. */
export const VEHICLE_DATA_CONTENT_UPDATED = "2026-09-04";

/** Derived vehicle datasets and their downloadable packaging last updated. */
export const VEHICLE_DATA_DATASET_UPDATED = "2026-08-13";

/** Human-readable sitemap updated when the vehicle-data resource was added. */
export const SITE_MAP_CONTENT_UPDATED = "2026-08-10";

/** The offer, in the owner's words. The first three lead every page hero. */
export const PROMISE_POINTS = [
  "Instant quote",
  "Free towing",
  "Cash payment before pickup",
  "Price in writing",
  "Pickup time booked with you",
  "Receipt and buyer details",
] as const;
