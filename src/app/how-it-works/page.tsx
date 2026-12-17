import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/templates/PagePieces";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Accordion } from "@/components/ui/accordion";
import { breadcrumbListSchema } from "@/lib/json-ld-schemas";
import {
  BUSINESS,
  HOW_IT_WORKS_CONTENT_UPDATED,
  OPEN_GRAPH_DEFAULTS,
  SHARED_PICKUP_IMAGE_ALT,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "How It Works: Sell Your Car for Cash in Brisbane",
  description: `See how selling your car to Caraway works: instant quote, a written offer, free towing, and cash payment before pickup. Call ${BUSINESS.phoneDisplay}.`,
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    ...OPEN_GRAPH_DEFAULTS,
    type: "website",
    url: "/how-it-works",
    title: "How It Works: Sell Your Car for Cash in Brisbane | Caraway",
    description:
      "Four clear steps: tell us about your car, get an instant quote, free towing, and cash payment before pickup.",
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
    title: "How It Works: Sell Your Car for Cash in Brisbane | Caraway",
    description:
      "Four clear steps: tell us about your car, get an instant quote, free towing, and cash payment before pickup.",
    images: [
      {
        url: "/images/tow-truck-hero.webp",
        alt: SHARED_PICKUP_IMAGE_ALT,
      },
    ],
  },
};

const canonical = `${SITE_URL}/how-it-works`;

/* Page-specific process FAQs. Deliberately distinct from the questions on
 * the homepage and /faq so each page owns its own Q&A content — this page
 * was previously clustered as a homepage duplicate in Search Console. */
const processFaqs = [
  {
    question: "Can the offer change when the driver arrives?",
    answer:
      "Only if the car is different from what you told us. If it matches, you get the price in the written offer, with free towing. If something is different, we talk it through before loading, and you can say no.",
  },
  {
    question: "How long does my quote stay valid?",
    answer:
      "The written offer says how long it lasts. If it runs out, or the car or its location changes, we check the details again and give you an up-to-date offer.",
  },
  {
    question: "Can someone else hand the car over for me?",
    answer:
      "It can be done if you arrange it with us first. Tell us who will be there. We need to check their ID, that they have your authority, and the car's papers before pickup.",
  },
  {
    question: "What if the car can't roll or is in an awkward spot?",
    answer:
      "Tell us before you accept the offer: a basement car park, locked gate, steep driveway, seized brakes, missing wheels or soft ground. It can change the truck we send, the pickup time and the price.",
  },
];

const pickupChecklist = [
  { text: "Current photo ID, such as a Queensland driver licence" },
  { text: "Rego papers or proof of ownership, if you have them" },
  { text: "All the keys you have, including spares" },
  { text: "Finance, insurance or estate papers, if they apply" },
  { text: "Your belongings taken out, and your e-tag or toll account details so you can remove the car from it" },
];

const paperworkGuides = [
  {
    label: "How to transfer car ownership in QLD",
    href: "/blog/how-to-transfer-car-ownership-qld",
  },
  {
    label: "Cancelling rego after selling a car in QLD",
    href: "/blog/cancel-rego-after-selling-car-qld",
  },
  {
    label: "What paperwork you need to sell a car in QLD",
    href: "/blog/what-paperwork-to-sell-a-car-qld",
  },
  {
    label: "What happens with number plates when you sell",
    href: "/blog/number-plates-when-selling-car-qld",
  },
];

const h3Classes = "mb-2 text-xl font-bold leading-snug text-primary";

const proseClasses = "text-[1.0625rem] leading-[1.7] text-foreground";

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbListSchema([
            { name: "Home", item: `${SITE_URL}/` },
            { name: "How It Works", item: canonical },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${canonical}#webpage`,
            url: canonical,
            name: "How Caraway Works",
            description:
              "How Caraway's instant quote, written offer, free towing and cash payment before pickup work in Brisbane.",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            dateModified: HOW_IT_WORKS_CONTENT_UPDATED,
          },
        ]}
      />
      <PageShell
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "How it works" },
        ]}
        title="Sell your car in four clear steps."
        subtitle={
          <p>
            Details, offer, pickup, payment — the four steps to{" "}
            <Link href="/sell-my-car-brisbane">
              sell your car in Brisbane
            </Link>{" "}
            with Caraway.
          </p>
        }
      >
        <HowItWorks showHeader={false} />

        <section
          aria-labelledby="process-detail-heading"
          className="bg-background"
        >
          <div className="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <div>
              <SectionHeading id="process-detail-heading">
                What actually happens at each step
              </SectionHeading>

              <div className="mt-7 border-t border-border pt-6">
                <h3 className={h3Classes}>
                  1. Tell us about the car
                </h3>
                <p className={proseClasses}>
                  Call {BUSINESS.phoneDisplay} for an instant quote, or fill in the quote form below and we call you back. Tell us about the car, its condition and where it is. Mention anything that makes loading harder: a flat battery, missing wheels, a car that won&apos;t roll, or parking in a basement or behind a gate. Clear photos of the outside, the inside, the access and any damage help. Accurate details mean the price and the pickup plan don&apos;t need to change later.
                </p>
              </div>

              <div className="mt-7 border-t border-border pt-6">
                <h3 className={h3Classes}>
                  2. Get an instant quote
                </h3>
                <p className={proseClasses}>
                  We price the car on its details and on current demand for parts, resale and scrap. If we can buy it, we give you a quote and put the offer in writing. The written offer says what the price is based on, how long it lasts, that towing is free, and what could change the price. You can say yes or no.
                </p>
              </div>

              <div className="mt-7 border-t border-border pt-6">
                <h3 className={h3Classes}>
                  3. Book the pickup
                </h3>
                <p className={proseClasses}>
                  Once you accept, we book a pickup time with you. Towing is free. Tell us if the car doesn&apos;t run, or about a height limit, narrow driveway, gate, slope, soft ground or missing wheel, so we send the right truck. Don&apos;t move or deliver the car anywhere unless we&apos;ve agreed that with you.
                </p>
              </div>

              <div className="mt-7 border-t border-border pt-6">
                <h3 className={h3Classes}>
                  4. Get paid, then the car leaves
                </h3>
                <p className={proseClasses}>
                  On the day, the driver checks the car matches what you told us. We pay you cash before the car is loaded. Count it before you hand over the keys. Keep the receipt showing the car, the date, the amount and our details, plus proof of the Queensland seller steps that apply to your sale.
                </p>
              </div>
            </div>

            <div>
              <SectionHeading>What to have ready on pickup day</SectionHeading>
              <ul className="list-ticks space-y-4 text-[1.0625rem] text-foreground">
                {pickupChecklist.map(({ text }) => (
                  <li key={text}>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
              <p className={`${proseClasses} mt-5`}>
                We can usually quote from the car&apos;s details, VIN, photos and your ID. To finish the sale we need to see that the car is yours to sell, with any rego, finance, insurance, estate or company papers that apply. A VIN check alone does not prove ownership. For more, see our guide to{" "}
                <Link
                  href="/blog/preparing-your-car-for-pickup"
                  className="font-medium text-primary link-underline"
                >
                  preparing your car for pickup
                </Link>
                .
              </p>
            </div>

            <div>
              <SectionHeading>After the sale: the Queensland paperwork</SectionHeading>
              <p className={proseClasses}>
                You get a signed receipt with our details. You need those for the seller&apos;s steps with the Department of Transport and Main Roads (TMR). For a registered car that usually means completing the transfer or cancelling the rego. For an unregistered car, the receipt is your record. Number plate rules differ for transfers, cancellations and personalised plates, so check current TMR guidance for your situation and keep proof of the step you complete. Close off tolls and insurance for the car the same day. These guides cover each situation:
              </p>
              <ul className="mt-6 border-t-2 border-primary">
                {paperworkGuides.map((guide) => (
                  <li key={guide.href} className="border-b border-border">
                    <Link
                      href={guide.href}
                      className="group flex min-h-12 items-center justify-between gap-4 py-3 text-base font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <span className="flex-1 decoration-cta decoration-2 underline-offset-[5px] group-hover:underline">{guide.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-primary/45 transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading>Common questions about the process</SectionHeading>
              <Accordion items={processFaqs} />
            </div>
          </div>
        </section>

        <QuoteForm source="how-it-works" />
        <FinalCTA tone="green" />
      </PageShell>
    </>
  );
}
