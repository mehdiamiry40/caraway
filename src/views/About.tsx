import { PageShell } from "@/components/layout/PageShell";
import { TrustBadges } from "@/components/sections/TrustBadges";
import { BUSINESS } from "@/lib/site";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/templates/PagePieces";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TrackedOutboundLink } from "@/components/layout/TrackedOutboundLink";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "About Caraway" }
];

const features = [
  { title: "Instant quote", desc: "Free, and you don't have to accept it." },
  { title: "Free towing", desc: "When we buy your car." },
  { title: "Cash payment before pickup", desc: "You're paid before the car is loaded." },
  { title: "Price in writing", desc: "Before we book a pickup time with you." },
  { title: "Running or not", desc: "Running, damaged, scrap or unregistered. We can't buy every car." },
  { title: "A receipt with our details", desc: "Keep it for your records." },
];

const proseClass = "text-[1.0625rem] leading-[1.7] text-foreground";

export default function About() {
  return (
    <PageShell
      breadcrumbs={breadcrumbs}
      title="A Brisbane buyer — not a broker."
      subtitle={
        <p>A locally owned Brisbane car buyer, paying cash for cars across Greater Brisbane.</p>
      }
    >
      <div className="site-container py-10 sm:py-12 lg:py-16">
        {/* Story on the left, the plain facts on the right. Source order is
            unchanged, so on a phone it simply reads top to bottom. */}
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <SectionHeading>Who we are</SectionHeading>
              <p className={proseClass}>
                Caraway is a Brisbane-based car buyer run by {BUSINESS.legalName}. We buy your car directly from you. You get an instant quote, the offer in writing, free towing, and cash payment before pickup.
              </p>
              <p className={cn(proseClass, "mt-4")}>
                We started Caraway to make{" "}
                <Link href="/cash-for-cars-brisbane" className="text-primary font-medium link-underline">
                  cash for cars in Brisbane
                </Link>{" "}
                simple and honest: no towing fees, no price that changes on the day for no
                reason, and no pressure to accept. That goes for a car that runs perfectly and
                for one that hasn&apos;t moved in years.
              </p>
              <Image
                src="/images/tow-truck-hero.webp"
                alt="Tilt-tray truck carrying a silver sedan"
                width={800}
                height={800}
                sizes="(max-width: 767px) calc(100vw - 2rem), 768px"
                loading="lazy"
                className="mt-7 aspect-[16/9] h-auto w-full rounded-md object-cover object-[30%_62%]"
              />
            </div>

            <div className="border-l-4 border-accent bg-secondary px-5 py-5 sm:px-7">
              <SectionHeading>
                Meet the founder
              </SectionHeading>
              <p className={proseClass}>
                I&apos;m <strong className="font-semibold text-foreground">{BUSINESS.founder}</strong>, and I run Caraway out of Brisbane. I started this business because I was tired of watching mates get lowballed by dealers and ghosted by Gumtree buyers. If something goes sideways on your pickup, you email me directly at <a href={BUSINESS.emailHref} className="text-primary font-medium link-underline">{BUSINESS.email}</a>.
              </p>
              <p className={cn(proseClass, "mt-4")}>
                Caraway is a registered Australian business name operated by {BUSINESS.legalName} as a {BUSINESS.businessStructure.toLowerCase()} (ABN {BUSINESS.abn}). Before pickup, we tell you who is coming and when. You get a receipt with our details.
              </p>
              <p className="mt-3 text-base">
                <TrackedOutboundLink
                  href={BUSINESS.googleBusinessUrl}
                  label="Google reviews"
                  location="about_founder"
                  className="link-arrow"
                >
                  View Caraway on Google
                </TrackedOutboundLink>
              </p>
            </div>
          </div>

          <div className="space-y-12 lg:col-span-5">
            <div>
              <SectionHeading>What sets us apart</SectionHeading>
              <dl className="list-ticks space-y-5">
                {features.map(({ title, desc }) => (
                  <div key={title}>
                    <dt className="text-lg font-bold leading-snug text-foreground">{title}</dt>
                    <dd className="mt-0.5 text-base leading-relaxed text-foreground">{desc}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <SectionHeading>Our service area</SectionHeading>
              <p className={proseClass}>
                Greater Brisbane. We check your address before we book a pickup.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/#quote-form" className={cn(buttonVariants({ variant: "default" }), "w-full sm:w-auto")}>
                  Get my quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/locations" className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-auto")}>
                  See pickup areas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TrustBadges tone="green" />
    </PageShell>
  );
}
