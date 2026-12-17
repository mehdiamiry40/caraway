import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Banknote, Car, CarFront, CloudHail, FileX2, Recycle, Truck, Wrench } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { breadcrumbListSchema } from "@/lib/json-ld-schemas";
import { services } from "@/data/services";
import {
  BUSINESS,
  OPEN_GRAPH_DEFAULTS,
  SERVICES_CONTENT_UPDATED,
  SHARED_PICKUP_IMAGE_ALT,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Cash for Cars & Car Removal Services in Brisbane",
  description: `Caraway's services in Brisbane: cash for cars, car removal, and buying used, damaged, scrap, hail-damaged and unregistered cars. Call ${BUSINESS.phoneDisplay}.`,
  alternates: { canonical: "/services" },
  openGraph: {
    ...OPEN_GRAPH_DEFAULTS,
    type: "website",
    url: "/services",
    title: "Cash for Cars & Car Removal Services in Brisbane | Caraway",
    description:
      "Caraway's services in Brisbane: cash for cars, car removal, and buying used, damaged, scrap, hail-damaged and unregistered cars.",
    images: [
      {
        url: "/images/tow-truck-hero.webp",
        width: 800,
        height: 800,
        alt: SHARED_PICKUP_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cash for Cars & Car Removal Services in Brisbane | Caraway",
    description:
      "Caraway's services in Brisbane: cash for cars, car removal, and buying used, damaged, scrap, hail-damaged and unregistered cars.",
    images: [
      {
        url: "/images/tow-truck-hero.webp",
        alt: SHARED_PICKUP_IMAGE_ALT,
      },
    ],
  },
};

const canonical = `${SITE_URL}/services`;

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "car-removal-brisbane": Truck,
  "sell-my-car-brisbane": CarFront,
  "cash-for-cars-brisbane": Banknote,
  "scrap-car-removal-brisbane": Recycle,
  "damaged-cars-brisbane": Wrench,
  "unregistered-cars-brisbane": FileX2,
  "hail-damaged-cars-brisbane": CloudHail,
  "sell-toyota-hilux-brisbane": Car,
};
export const SERVICE_HUB_HEADING =
  "Cash for cars and car removal services in Brisbane.";

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbListSchema([
            { name: "Home", item: `${SITE_URL}/` },
            { name: "Services", item: canonical },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${canonical}#webpage`,
            url: canonical,
            name: "Caraway cash for cars and car removal services",
            description:
              "Caraway's cash for cars, car removal and car-buying services across Greater Brisbane.",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            dateModified: SERVICES_CONTENT_UPDATED,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: services.map((service, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: service.h1,
                url: `${SITE_URL}/${service.slug}`,
              })),
            },
          },
        ]}
      />
      <PageShell
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        title={SERVICE_HUB_HEADING}
        subtitle={
          <p>Pick the one that fits your car.</p>
        }
      >
        <section className="bg-background py-10 sm:py-12 lg:py-16">
          <div className="site-container">
            {/* One outlined box per service, each with a line icon; the whole
                box is the link. */}
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {services.map((service) => {
                const Icon = SERVICE_ICONS[service.slug] ?? CarFront;
                return (
                  <li key={service.slug}>
                    <Link
                      href={`/${service.slug}`}
                      className="group flex h-full flex-col items-center gap-3 rounded-sm border-2 border-accent px-3 py-7 text-center transition-colors duration-150 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-5"
                    >
                      <Icon className="h-12 w-12 text-accent group-hover:text-accent-foreground sm:h-14 sm:w-14" strokeWidth={1.5} aria-hidden="true" />
                      <h2 className="text-lg font-bold leading-snug text-primary text-balance group-hover:text-accent-foreground sm:text-xl">
                        {service.h1.split(" — ")[0]}
                      </h2>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
        <FinalCTA tone="green" />
      </PageShell>
    </>
  );
}
