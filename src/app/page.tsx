import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/lib/json-ld-schemas";
import {
  BUSINESS,
  HOME_CONTENT_UPDATED,
  OPEN_GRAPH_DEFAULTS,
  SHARED_PICKUP_IMAGE_ALT,
  SITE_URL,
} from "@/lib/site";
import Home from "@/views/Home";

/**
 * The homepage is the site's lead page for "cash for cars Brisbane" (owner's
 * decision, 17 December 2026): the title, H1, description and schema names
 * all start with the phrase. "Car removal Brisbane" belongs to
 * /car-removal-brisbane and "sell my car Brisbane" to /sell-my-car-brisbane,
 * so the homepage mentions car removal but never uses those exact phrases.
 */
const HOME_TITLE =
  "Cash for Cars Brisbane | Car Removal & Free Towing | Caraway";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: `Cash for cars Brisbane: instant quote, free towing and cash payment before pickup. We buy cars running or not, with the offer in writing. Call ${BUSINESS.phoneDisplay}.`,
  // Canonical is rendered manually in the JSX below. Next.js's metadata
  // resolver strips the trailing slash from root-path canonicals when
  // `trailingSlash: false` (see resolve-url.js: `pathname === '/' ? origin : href`),
  // producing `https://caraway.au` instead of `https://caraway.au/`.
  // That string mismatch is what GSC flags as "Alternative page with proper
  // canonical tag" against the slash-bearing URL Google actually crawls.
  openGraph: {
    ...OPEN_GRAPH_DEFAULTS,
    type: "website",
    title: HOME_TITLE,
    description:
      "Cash for cars in Brisbane, running or not. Instant quote, the offer in writing, free towing and cash payment before pickup.",
    images: [
      {
        url: "/images/og-card.jpg",
        width: 1200,
        height: 630,
        alt: SHARED_PICKUP_IMAGE_ALT,
      },
    ],
  },
  twitter: { card: "summary_large_image", title: HOME_TITLE },
};

export const homeStructuredData = [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "Cash for Cars Brisbane | Caraway",
      description:
        "Caraway pays cash for cars in Brisbane. Instant quote, the offer in writing, free towing and cash payment before pickup across Greater Brisbane.",
      dateModified: HOME_CONTENT_UPDATED,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#vehicle-buying-service` },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
        ],
      },
    },
    serviceSchema({
      id: `${SITE_URL}/#vehicle-buying-service`,
      url: `${SITE_URL}/`,
      name: "Cash for cars Brisbane",
      description:
        "Cash for cars across Greater Brisbane: instant quote, the offer in writing, free towing and cash payment before pickup.",
      serviceType: "Cash for cars",
    }),
];

export default function HomePage() {
  return (
    <>
      <link rel="canonical" href={`${SITE_URL}/`} />
      <meta property="og:url" content={`${SITE_URL}/`} />
      <Home />
      <JsonLd data={homeStructuredData} />
    </>
  );
}
