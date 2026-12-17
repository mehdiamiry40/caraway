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
 * The homepage supports the "sell my car Brisbane" owner page
 * (/sell-my-car-brisbane) with Caraway's written-offer differentiator. It does
 * not lead with an exact-match head term of its own.
 */
const HOME_TITLE =
  "Written Offer to Sell Your Car in Brisbane | Free Towing | Caraway";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: `A written offer to sell your car in Brisbane, running or not. Instant quote, free towing, and cash payment before pickup. Call ${BUSINESS.phoneDisplay}.`,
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
      "A written offer for your car, running or not. Instant quote, free towing, and cash payment before pickup across Greater Brisbane.",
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
      name: "Written Offer to Sell Your Car in Brisbane | Caraway",
      description:
        "Caraway is a Brisbane-based car buyer. Instant quote, a written offer, free towing, and cash payment before pickup across Greater Brisbane.",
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
      name: "Car buying with a written offer in Brisbane",
      description:
        "Cash for cars across Greater Brisbane: instant quote, written offer, free towing, and cash payment before pickup.",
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
