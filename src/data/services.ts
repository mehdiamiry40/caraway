import { cache } from "react";
import { BUSINESS } from "@/lib/site";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ServiceSection {
  heading: string;
  content: string;
  checklistItems?: string[];
  image?: ServiceImage;
  supportLink?: {
    href: string;
    label: string;
  };
}

export interface ServicePage {
  slug: string;
  serviceType: string;
  updatedAt?: string;
  reviewedAt?: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: ServiceSection[];
  faqs: ServiceFAQ[];
  relatedServices: string[];
  relatedSuburbs: string[];
}

export const services: ServicePage[] = [
  {
    slug: "car-removal-brisbane",
    serviceType: "Vehicle purchase and collection service",
    updatedAt: "2026-10-18",
    reviewedAt: "2026-08-07",
    title: "Car Removal Brisbane | Pickup Included When We Buy",
    metaDescription: `Car removal Brisbane for unwanted, damaged and non-running cars. Get a written offer first; pickup is included when Caraway buys. Call ${BUSINESS.phoneDisplay}.`,
    h1: "Car Removal Brisbane — Pickup Included When We Buy",
    intro:
      "Need an unwanted, damaged or non-running car gone? Caraway buys and removes vehicles across Greater Brisbane, and pickup is included whenever we buy. Send the car's details and location, get a written offer, and we confirm the right truck and a collection window before anyone is dispatched.",
    sections: [
      {
        heading: "Car Removal That Pays You",
        content:
          "Car removal is how most of our cash for cars jobs in Brisbane end: we assess the vehicle, agree a price, then collect it. You aren't paying a tow operator to take the car away \u2014 when Caraway buys, the removal is part of the deal and the payment arrangement is confirmed before the truck arrives.",
        supportLink: {
          href: "/",
          label: "How Caraway's written offer and pickup work in Brisbane",
        },
      },
      {
        heading: "How Brisbane Car Removal Works",
        content:
          "Share the make, model, year, condition, suburb, and access details. We will assess whether we can buy the vehicle and confirm an offer, a collection window, and the equipment required. At pickup, the operator checks the vehicle against the description, confirms the agreed payment arrangement before loading, and provides a signed receipt and buyer details.",
        supportLink: {
          href: "/blog/tow-truck-cost-brisbane#when-a-vehicle-sale-can-include-pickup",
          label: "Understand purchase pickup versus general towing",
        },
      },
      {
        heading: "What Included Pickup Means",
        content:
          "There is no separate towing deduction when Caraway buys the vehicle and the car and access match the supplied details. This is a vehicle-purchase service, not a general towing service. If we cannot buy the vehicle or safely arrange collection, we will tell you before a pickup is booked.",
        supportLink: {
          href: "/blog/how-to-get-the-best-cash-for-cars-price-brisbane#compare-three-vehicle-buyer-quotes",
          label: "Compare pickup costs and effective net offers",
        },
      },
      {
        heading: "Non-Running and Difficult-to-Move Cars",
        content:
          "Tell us whether the vehicle starts, rolls, steers, brakes, and has all wheels and keys. Also disclose seized brakes, flat or missing tyres, locked steering, loose parts, fire damage, or severe structural damage. Suitable loading equipment may be arranged after the condition and access are reviewed, but not every vehicle can be recovered from every position.",
        supportLink: {
          href: "/unregistered-cars-brisbane",
          label: "Review unregistered-vehicle quote, document, and pickup requirements",
        },
      },
      {
        heading: "Access Details to Confirm Before Booking",
        content:
          "Photos and measurements are useful for underground car parks, steep or narrow driveways, backyards, soft ground, locked compounds, height limits, and vehicles blocked by other objects. Clear a safe path where possible. Accurate access details protect the agreed quote and reduce the risk of a failed collection.",
        checklistItems: [
          "Whether the vehicle starts, rolls, steers, brakes, and has keys.",
          "All wheels and tyres, including flat or missing tyres, seized brakes, and loose components.",
          "The exact vehicle position and path to it, including gates, turns, parked vehicles, and obstacles.",
          "Available width and height, driveway slope, ground surface, overhead clearance, and loading space.",
          "Photos from the access point to the vehicle, plus measurements wherever clearance is limited.",
        ],
        image: {
          src: "/images/car-removal-brisbane-access-readiness-v1.jpg",
          alt: "Vehicle pickup-access diagram showing wheel and steering checks, gate width, height clearance, driveway slope and surface, turns, and obstacles",
          caption:
            "Show the full path from the street to the vehicle so the operator can assess movement, clearance, surface, turns, and obstacles before booking.",
          width: 1200,
          height: 630,
        },
        supportLink: {
          href: "/blog/preparing-your-car-for-pickup#plates-rego-and-tow-truck-access",
          label: "Prepare the vehicle, documents, and access for pickup",
        },
      },
      {
        heading: "Car Removal Coverage Around Brisbane",
        content:
          "We assess pickups across Brisbane and surrounding parts of Logan, Ipswich, Redlands, and Moreton Bay. Scheduling depends on the suburb, vehicle condition, access, traffic, and operator availability. A collection window is confirmed before dispatch rather than assumed from a postcode alone.",
        supportLink: {
          href: "/how-it-works",
          label: "See the complete assessment, collection, payment, and receipt process",
        },
      },
      {
        heading: "Paperwork and What Happens After Collection",
        content:
          "Bring current photo identification, all keys, and relevant registration, finance, insurer, estate, or ownership records. You remain responsible for the Queensland seller steps that apply. Depending on its condition and lawful status, a purchased vehicle may be resold, used for parts, or transferred to an appropriate downstream specialist.",
        supportLink: {
          href: "/blog/what-paperwork-to-sell-a-car-qld#at-a-glance-queensland-seller-paperwork-checklist",
          label: "Open the Queensland seller paperwork checklist",
        },
      },
    ],
    faqs: [
      {
        question: "Is car removal free in Brisbane?",
        answer:
          "Pickup is included when Caraway buys the vehicle and its condition and access match the details provided. We do not offer a universal free towing service for vehicles we do not buy.",
      },
      {
        question: "Can you remove a car that does not run?",
        answer:
          "We can assess non-running vehicles. Tell us whether the car rolls, steers, brakes, and has all wheels so the required loading method can be reviewed before booking.",
      },
      {
        question: "Can you collect from a garage or backyard?",
        answer:
          "Possibly. Send photos and measurements showing clearance, slope, surface, turns, gates, and obstacles. Collection depends on safe operator and equipment access.",
      },
      {
        question: "What do I need at pickup?",
        answer:
          "Have current photo ID, all keys you hold, and the relevant ownership, registration, finance, insurer, or estate documents. Remove personal belongings before the operator arrives.",
      },
      {
        question: "What is the quickest lawful way to get rid of an old car in Brisbane?",
        answer:
          "There is no guaranteed quickest route. To reduce avoidable delay, have photo ID, keys, relevant ownership or registration records, condition photos, and accurate access details ready, then confirm the buyer identity, written sale terms, payment arrangement, and collection window before dispatch.",
      },
    ],
    relatedServices: [
      "cash-for-cars-brisbane",
      "scrap-car-removal-brisbane",
      "damaged-cars-brisbane",
    ],
    relatedSuburbs: ["logan", "springwood", "beenleigh", "moorooka"],
  },
  {
    slug: "sell-my-car-brisbane",
    serviceType: "Vehicle buying service",
    updatedAt: "2026-10-18",
    title: "Sell My Car Brisbane | Direct Vehicle-Buyer Quote",
    metaDescription: `Sell your car in Brisbane to a direct buyer: one written offer, no listings or test drives, and pickup included when Caraway buys. Call ${BUSINESS.phoneDisplay}.`,
    h1: "Sell My Car Brisbane — A Direct Buyer Option",
    intro:
      "Selling your car in Brisbane doesn't have to mean weeks of listings, test drives and no-shows. Caraway is a direct buyer: send the details, get one written offer, compare it with your other options, and accept only if it suits you. Pickup is included when we buy.",
    sections: [
      {
        heading: "Selling for Cash Instead of Trading In",
        content:
          "A dealer trade-in ties your car's price to buying another one from the same yard, which makes it hard to see what the old car was really worth. Selling to Caraway separates the two: you get a written figure for your car on its own, paid as agreed at pickup, and you're free to buy your next car anywhere. It's the same process behind our cash for cars Brisbane service.",
        supportLink: {
          href: "/cash-for-cars-brisbane",
          label: "See how cash for cars works in Brisbane",
        },
      },
      {
        heading: "Direct Sale or Private Listing?",
        content:
          "A private listing may suit an owner willing to prepare the vehicle, advertise, answer enquiries, arrange inspections, and negotiate with individual buyers. A direct sale may suit an owner who values a single buyer, an agreed collection plan, and fewer appointments. Compare the likely net return, time, paperwork, and certainty before choosing either route.",
      },
      {
        heading: "Details That Make a Quote More Accurate",
        content:
          "Share the exact variant where known, year, kilometres, registration status, service history, mechanical condition, body damage, warning lights, modifications, missing components, and suburb. Recent photos of every side, the interior, odometer, and damaged areas reduce uncertainty. Disclose finance or insurer involvement before accepting an offer.",
        image: {
          src: "/images/cash-for-cars-quote-readiness-v1.jpg",
          alt: "Vehicle quote-readiness diagram showing front, rear and side photos, the interior and odometer, visible damage, and driveway access",
          caption:
            "A complete set of current vehicle and access photos helps a buyer assess what is visible before confirming an individual quote.",
          width: 1200,
          height: 630,
        },
      },
      {
        heading: "Used Cars We Can Assess",
        content:
          "Caraway considers many used sedans, hatchbacks, wagons, utes, SUVs, four-wheel drives, vans, and light commercial vehicles. Age or high kilometres do not automatically exclude a car, but the quote depends on condition, completeness, identity, ownership authority, access, and current demand. We do not claim to buy every vehicle.",
      },
      {
        heading: "Offer, Inspection, and Pickup",
        content:
          "The initial offer is based on the information provided. Before loading, the operator checks that the vehicle matches that description. If it does, the agreed offer stands; if a material difference is found, you can consider a revised offer and are not required to proceed. The payment arrangement is confirmed before collection.",
      },
      {
        heading: "Selling a Registered or Financed Vehicle",
        content:
          "Registration, safety-certificate, finance, and insurer requirements vary with the vehicle and sale. Confirm the current Queensland rules that apply to you. Do not sell a financed vehicle or accept an insurer or lender settlement arrangement until the relevant authority and payout position are clear.",
      },
    ],
    faqs: [
      {
        question: "How do I sell my car to Caraway?",
        answer:
          "Submit the make, model, year, kilometres, condition, suburb, and photos. We assess the information, make an offer where the vehicle is within scope, and confirm pickup and payment details if you accept.",
      },
      {
        question: "Do I need a safety certificate?",
        answer:
          "Requirements depend on registration status and sale type. Check current Queensland guidance for your circumstances before collection; Caraway does not replace that seller obligation.",
      },
      {
        question: "Can I sell a car with finance owing?",
        answer:
          "Only after the finance position and authority to sell are clarified. Obtain an up-to-date payout figure from the lender and discuss it before accepting an offer.",
      },
      {
        question: "Can the offer change at pickup?",
        answer:
          "The offer is based on the details supplied. It may change if the identity, condition, completeness, or access materially differs, but you can decline a revised offer.",
      },
    ],
    relatedServices: [
      "cash-for-cars-brisbane",
      "car-removal-brisbane",
      "damaged-cars-brisbane",
    ],
    relatedSuburbs: ["toowong", "kenmore", "moorooka", "springwood"],
  },
  {
    // Restored 8 December 2026 as the one Caraway page allowed to lead with
    // this phrase. See src/lib/service-consolidation.ts for the history.
    slug: "cash-for-cars-brisbane",
    serviceType: "Cash for cars vehicle buying service",
    updatedAt: "2026-12-08",
    title: "Cash for Cars Brisbane | Written Offer & Pickup",
    metaDescription: `Cash for cars Brisbane: tell us about your car, get a confirmed offer in writing, and pickup is included when Caraway buys. Call ${BUSINESS.phoneDisplay}.`,
    h1: "Cash for Cars Brisbane — Written Offer, Pickup Included",
    intro:
      "Want cash for a car in Brisbane without advertising it or haggling with strangers? Caraway buys cars directly from their owners across Greater Brisbane. You describe the car, a person reviews it and confirms an offer in writing, we come to you, and you are paid as agreed with a signed receipt.",
    sections: [
      {
        heading: "How Cash for Cars Works in Brisbane",
        content:
          "A cash for cars sale has four steps, and nothing is booked until you have accepted a figure. You deal with one buyer from the first message to the receipt, so there are no listings to write and no test drives to host.",
        checklistItems: [
          "Tell us about your car: make, model, year, kilometres, condition and suburb, by form or phone.",
          "Get a confirmed offer in writing, reviewed by a person, before any truck is booked.",
          "We come to you: a collection window is agreed and the car is loaded where it sits.",
          "Get paid as agreed, with a signed receipt and the buyer's details for your records.",
        ],
        supportLink: {
          href: "/how-it-works",
          label: "Read each of the four steps in detail",
        },
      },
      {
        heading: "Cars We Pay Cash For",
        content:
          "Caraway assesses sedans, hatchbacks, wagons, utes, SUVs, four-wheel drives, vans and light commercial vehicles. The car can be running or not, registered or unregistered, damaged, old, or only fit for scrap. Condition changes the figure rather than whether the car is worth describing to us, so say plainly what works and what does not.",
        supportLink: {
          href: "/scrap-car-removal-brisbane",
          label: "How old, junk and end-of-life cars are assessed",
        },
      },
      {
        heading: "What Affects Your Cash Offer",
        content:
          "The offer is built from the exact make, model and year, the kilometres, the mechanical and body condition, and whether the car is complete. Registration status, where the car is parked, how a truck can reach it, and current Brisbane demand for resale, parts and metal count as well. Missing parts, warning lights, accident, hail or flood damage and any finance owing should be mentioned at the start, because the written figure holds when the car matches what you told us.",
        supportLink: {
          href: "/blog/how-much-is-my-car-worth-brisbane",
          label: "What moves a car's value in Brisbane",
        },
      },
      {
        heading: "How and When You Are Paid",
        content:
          "The payment method and timing are agreed with you before the pickup is booked. Depending on the sale, payment is made in cash or by cleared bank transfer, and it is confirmed before the car leaves your property. At pickup the operator checks the car against its description. If it matches, the written offer stands; if something material is different, you can consider a revised offer or keep the car.",
        supportLink: {
          href: "/blog/how-to-avoid-cash-for-cars-scams-brisbane",
          label: "Payment, identity and receipt checks for any car buyer",
        },
      },
      {
        heading: "Brisbane Suburbs and Areas We Collect From",
        content:
          "We collect across Greater Brisbane and nearby parts of Logan, Ipswich, Moreton Bay and the Redlands. That takes in the inner west around Toowong and Kenmore, the southside around Moorooka and Springwood, Redcliffe to the north, Capalaba to the east, and Logan and Beenleigh to the south. Pickup is included when Caraway buys, and the collection window is confirmed with you before a truck is sent.",
        supportLink: {
          href: "/locations",
          label: "See every Brisbane area we cover",
        },
      },
      {
        heading: "Paperwork to Have Ready",
        content:
          "Have current photo ID, every key you hold, and whatever shows the car is yours to sell: registration papers, a purchase receipt, or finance, insurer or estate documents where they apply. Take your belongings out and remove the car from any toll account before the truck arrives. You complete the Queensland seller steps that apply to your sale and keep the confirmation with your receipt.",
        supportLink: {
          href: "/blog/what-paperwork-to-sell-a-car-qld#at-a-glance-queensland-seller-paperwork-checklist",
          label: "Open the Queensland seller paperwork checklist",
        },
      },
    ],
    faqs: [
      {
        question: "Do you pay cash when you pick up the car?",
        answer:
          "The payment method and timing are agreed before pickup. Depending on the sale, payment is made in cash or by cleared bank transfer, and it is confirmed before the car leaves your property.",
      },
      {
        question: "Do I have to accept the offer?",
        answer:
          "No. Asking for a quote is free and you are not obliged to accept it. Nothing is booked until you have agreed to the written offer and the pickup terms.",
      },
      {
        question: "Will you buy a car that does not run or is not registered?",
        answer:
          "We assess non-running and unregistered cars as well as registered, driving ones. Tell us whether the car starts, rolls, steers and brakes and where it is parked, so the right truck can be arranged.",
      },
      {
        question: "Is pickup included with a cash for cars offer?",
        answer:
          "Pickup is included when Caraway buys the car and the vehicle and access match the details you gave us. The collection window is confirmed before a truck is sent.",
      },
      {
        question: "Can the cash offer change on pickup day?",
        answer:
          "The written offer is based on the details you supply. It stands when the car matches them. If the car is materially different, you can consider a revised offer and you are free to decline it.",
      },
    ],
    relatedServices: [
      "sell-my-car-brisbane",
      "car-removal-brisbane",
      "scrap-car-removal-brisbane",
    ],
    relatedSuburbs: [
      "toowong",
      "kenmore",
      "moorooka",
      "springwood",
      "redcliffe",
      "capalaba",
      "logan",
      "beenleigh",
    ],
  },
  {
    slug: "scrap-car-removal-brisbane",
    serviceType: "End-of-life vehicle assessment and buying service",
    updatedAt: "2026-10-18",
    title: "Scrap Car Removal in Brisbane | Old & Junk Cars",
    metaDescription:
      "Scrap car removal in Brisbane for old, junk, incomplete, and end-of-life vehicles. Request a vehicle-specific quote; pickup is included when Caraway buys.",
    h1: "Scrap Car Removal in Brisbane — Old & Junk Cars",
    intro:
      "Old, junk or end-of-life car taking up the driveway? Caraway buys scrap cars across Greater Brisbane and collects them, with pickup included when we buy. The offer depends on the identifiable vehicle, what parts remain, its condition, location and access.",
    sections: [
      {
        heading: "Scrap Cars Still Have Value",
        content:
          "A car that will never drive again can still be worth something for its parts and metal. Scrap pricing is the low end of cash for cars in Brisbane, but it is rarely zero: a complete car with its catalytic converter, wheels and battery is worth more than a stripped shell. Tell us exactly what's left on it so the offer holds when the truck arrives.",
        supportLink: {
          href: "/",
          label: "Compare scrap offers with a written offer from Caraway",
        },
      },
      {
        heading: "When a Vehicle May Be at the End of Its Useful Life",
        content:
          "An owner may consider a scrap-car sale when repair costs no longer make sense, the vehicle has major mechanical or structural damage, important parts are missing, or long storage has left it deteriorated. 'Old', 'junk', and 'scrap' describe overlapping conditions rather than fixed price categories. A vehicle can still have value, but that value cannot be determined from weight or age alone.",
      },
      {
        heading: "How an End-of-Life Vehicle Is Assessed",
        content:
          "We consider the make, model, year, identity, completeness, body and drivetrain condition, location, access, and current demand for usable components or recoverable material. Photos of the full vehicle and missing or damaged areas are important. We do not publish generic dollar bands because two apparently similar wrecks can have very different value and recovery costs.",
      },
      {
        heading: "Completeness: Missing Parts, Wheels, and Identification",
        content:
          "Disclose a missing engine, transmission, catalytic converter, doors, wheels, keys, or identification plates before a quote is confirmed. Tell us whether the car rolls, steers, and brakes. Collection may require different equipment or may not be possible from the current position; photos and accurate access measurements help us decide before dispatch.",
      },
      {
        heading: "Purchase and Collection Are Separate Checks",
        content:
          "We first assess whether Caraway can buy the identifiable vehicle and agree purchase terms. Collection feasibility is then checked from its condition, position, location, and safe operator and equipment access. Pickup is included when Caraway buys and the vehicle and access match the supplied description.",
        supportLink: {
          href: "/car-removal-brisbane",
          label: "See Brisbane collection and access details",
        },
      },
      {
        heading: "What May Happen to an End-of-Life Vehicle",
        content:
          "The appropriate next step depends on the purchased vehicle's condition and lawful status. It may be resold, used for recoverable components, or transferred to an appropriate downstream dismantling or material-recovery specialist. Caraway does not promise a specific outcome before the vehicle has been assessed.",
      },
      {
        heading: "Identity, Authority, and Seller Records",
        content:
          "Have current photo identification and any registration or ownership records available. Estate, abandoned-vehicle, finance, or insurer situations may require additional authority. We provide a signed receipt and buyer details, while you complete and retain proof of the Queensland seller steps that apply.",
      },
    ],
    faqs: [
      {
        question: "How much is a scrap car worth in Brisbane?",
        answer:
          "Value depends on the identifiable vehicle, completeness, condition, location, access, and current parts or material demand. Accurate details and photos are needed for an individual quote.",
      },
      {
        question: "Do you assess old and junk cars as well as scrap cars?",
        answer:
          "Yes. Those terms often describe the same selling need, so this page covers old, junk, incomplete, and end-of-life vehicles in one assessment process.",
      },
      {
        question: "Can you collect a car with no wheels or engine?",
        answer:
          "Possibly, but the missing parts and access must be reviewed first. Send photos and explain how the vehicle is positioned so suitable equipment and feasibility can be assessed.",
      },
      {
        question: "Is pickup included?",
        answer:
          "Pickup is included when Caraway buys the vehicle and its condition and access match the information supplied.",
      },
    ],
    relatedServices: [
      "cash-for-cars-brisbane",
      "car-removal-brisbane",
      "damaged-cars-brisbane",
    ],
    relatedSuburbs: ["logan", "beenleigh", "capalaba", "redcliffe"],
  },
  {
    slug: "damaged-cars-brisbane",
    serviceType: "Damaged vehicle buying service",
    updatedAt: "2026-08-11",
    reviewedAt: "2026-08-11",
    title: "Cash for Flooded Cars in Brisbane | Vehicle Quotes",
    metaDescription:
      "Cash for flooded cars in Brisbane, plus accident, fire and write-off vehicles. Request a quote after checking ownership, insurance and written-off status.",
    h1: "Sell a Damaged Car in Brisbane",
    intro:
      "Accident, storm, flood or fire damage \u2014 or a mechanical failure that isn't worth fixing \u2014 doesn't stop a car from being sold. Caraway assesses damaged and written-off vehicles across Brisbane. The offer and collection plan depend on the damage, the vehicle's identity, your authority to sell, any insurer or finance interest, and safe access.",
    sections: [
      {
        heading: "Damaged Doesn't Mean Worthless",
        content:
          "Damaged vehicles are a large share of the cash for cars market in Brisbane because repair quotes often outrun the car's value. We price what the car is now \u2014 repairable, parts or scrap \u2014 rather than what it was before the damage. Clear photos of every damaged area, and a straight answer on whether it starts, rolls and steers, give you the most reliable offer.",
        supportLink: {
          href: "/",
          label: "How Caraway prices cars for cash in Brisbane",
        },
      },
      {
        heading: "Damage Details to Share for a Quote",
        content:
          "Provide photos of every side, the damaged area, interior, odometer, wheels, engine bay where safe, and the vehicle's current position. Tell us whether it starts, rolls, steers, brakes, leaks, has deployed airbags, or has loose and sharp components. Do not enter or move an unsafe vehicle merely to take photos.",
      },
      {
        heading: "Accident Cars and Written-Off Vehicles",
        content:
          "An insurer's total-loss or write-off decision affects who owns the salvage and what can lawfully happen next. Confirm whether the insurer has taken ownership, whether you retained the vehicle, and whether it has a written-off vehicle status before accepting another offer. Caraway does not provide insurance or registration advice and does not claim that a sale will beat an insurance outcome.",
      },
      {
        heading: "Flood, Fire, and Mechanical Damage",
        content:
          "Floodwater, fire, electrical faults, engine or transmission failure, and long-term exposure can create hidden hazards and change the value substantially. Describe water level, fire area, contamination, missing parts, and any professional assessment you have. Do not start a flood- or fire-affected vehicle unless a qualified person has said it is safe.",
        supportLink: {
          href: "/blog/sell-flood-damaged-car-brisbane#document-the-water-exposure",
          label: "Review flood-damage safety, insurer, and sale steps",
        },
      },
      {
        heading: "How Damage Affects the Offer",
        content:
          "We consider the vehicle's make, model, year, identity, completeness, pre-existing condition, damaged systems, location, access, and current demand. There is no dependable generic price for an accident or written-off car. The initial offer is based on the supplied facts and is checked against the vehicle before loading.",
      },
      {
        heading: "Safe Recovery and Pickup",
        content:
          "A damaged car may need a winch, tilt tray, skates, or other suitable loading equipment arranged through the assigned pickup operator. Recovery depends on access and whether the vehicle can be handled safely. Tell us about unstable panels, leaking fluids, missing wheels, restricted clearance, police holds, workshop fees, or storage conditions before booking.",
      },
      {
        heading: "Documents and Authority to Sell",
        content:
          "Have current photo ID, ownership records, insurer correspondence, finance information, and any written-off-vehicle documents that apply. Storage-yard or workshop releases may also be required. Caraway provides a receipt and buyer details; you remain responsible for the seller and registration steps that apply in Queensland.",
      },
    ],
    faqs: [
      {
        question: "Can I sell a car after an insurance write-off?",
        answer:
          "Only if you still own it and have authority to sell. Confirm the insurer's settlement and salvage position, any finance interest, and the vehicle's written-off status before accepting an offer.",
      },
      {
        question: "Do you assess cars that cannot be driven?",
        answer:
          "Yes, subject to condition and safe access. Explain whether the car rolls, steers, brakes, leaks, or has unstable damage so the recovery requirements can be reviewed.",
      },
      {
        question: "How is an accident-damaged car valued?",
        answer:
          "The quote considers the vehicle, completeness, type and extent of damage, location, access, ownership status, and current demand. Photos and accurate disclosures are essential.",
      },
      {
        question: "Should I accept a buyer's offer before my insurer decides?",
        answer:
          "No. Clarify the insurer's decision, salvage ownership, and any finance obligations first so you know whether you are authorised to sell.",
      },
    ],
    relatedServices: [
      "hail-damaged-cars-brisbane",
      "car-removal-brisbane",
      "scrap-car-removal-brisbane",
    ],
    relatedSuburbs: ["logan", "springwood", "capalaba", "beenleigh"],
  },
  {
    slug: "unregistered-cars-brisbane",
    serviceType: "Unregistered vehicle buying service",
    updatedAt: "2026-11-30",
    reviewedAt: "2026-11-30",
    title: "Unregistered Car Removal Brisbane | Quote",
    metaDescription:
      "Unregistered car removal Brisbane with a vehicle-specific quote, ownership document check and pickup assessment. Pickup is included when Caraway buys.",
    h1: "Unregistered Car Removal in Brisbane",
    intro:
      "Expired or cancelled registration doesn't decide whether a car can be sold. Caraway assesses unregistered vehicles across Brisbane on the car itself, your authority to sell it, where it sits and how it can be collected \u2014 and pickup is included when we buy, so it never needs to be driven on the road.",
    sections: [
      {
        heading: "No Rego, No Problem for the Offer",
        content:
          "An unregistered car can't legally be driven to a buyer, which is why collection matters so much. When Caraway buys, the vehicle is loaded where it sits. Registration status is one input into the offer alongside condition and completeness \u2014 it's the same assessment we use for every cash for cars job in Brisbane.",
        supportLink: {
          href: "/",
          label: "Read how Caraway's written offer and pickup work in Brisbane",
        },
      },
      {
        heading: "Unregistered Vehicles We Can Assess",
        content:
          "We can consider vehicles with expired or cancelled Queensland registration, vehicles stored off-road, and some interstate-registration situations. The VIN or other identifiers must be available and you must have authority to sell. A missing number plate or registration label is not proof of ownership.",
      },
      {
        heading: "What to Provide With Your Quote Request",
        content:
          "Share the make, model, year, VIN where requested, kilometres, condition, suburb, access, and whether the car starts, rolls, steers, and brakes. Explain why the registration ended and provide relevant registration or ownership records. Do not drive an unregistered vehicle on a public road to facilitate collection.",
      },
      {
        heading: "Proof of Identity and Authority",
        content:
          "Have current photo identification and the best available proof linking you to the vehicle. Estate, company, deceased-owner, abandoned-vehicle, finance, or insurer situations can require additional documents or authority. We may decline or pause a purchase where identity or ownership cannot be established.",
      },
      {
        heading: "Collection From Private Property",
        content:
          "The vehicle must be somewhere it can lawfully and safely be collected. Tell us about apartment parking, height limits, steep driveways, locked gates, soft ground, missing wheels, or restricted access. A suitable pickup operator may be arranged only after the car and access details are reviewed.",
        supportLink: {
          href: "/blog/park-unregistered-car-street-qld#moving-an-unregistered-vehicle-check-the-exact-journey",
          label: "Check Queensland movement rules for an unregistered vehicle",
        },
      },
      {
        heading: "Queensland Seller Steps",
        content:
          "The steps for transferring, cancelling, or documenting a sale vary with registration status and circumstances. Check current Queensland transport guidance for your vehicle and keep evidence of what you submit. Caraway provides a signed receipt and buyer details but does not complete your personal seller obligations for you.",
      },
    ],
    faqs: [
      {
        question: "Can I sell a car with expired registration?",
        answer:
          "Potentially. Caraway assesses the vehicle and your authority to sell it. Registration status, identity, ownership records, condition, and access all affect whether the purchase can proceed.",
      },
      {
        question: "Can I drive the unregistered car to meet the truck?",
        answer:
          "Do not drive an unregistered vehicle on a public road unless you have confirmed lawful authority to do so. Describe its current position so collection access can be assessed instead.",
      },
      {
        question: "What documents do I need?",
        answer:
          "Current photo ID and records showing your connection and authority to sell are important. The exact documents depend on registration, finance, insurer, estate, or company circumstances.",
      },
      {
        question: "Is pickup included for an unregistered car?",
        answer:
          "Pickup is included when Caraway buys the vehicle and the condition, location, and access match the information supplied.",
      },
    ],
    relatedServices: [
      "car-removal-brisbane",
      "sell-my-car-brisbane",
    ],
    relatedSuburbs: ["moorooka", "toowong", "logan", "redcliffe"],
  },
  {
    slug: "hail-damaged-cars-brisbane",
    serviceType: "Hail-damaged vehicle buying service",
    updatedAt: "2026-10-18",
    title: "Hail Damaged Cars Brisbane | Vehicle Quote & Pickup",
    metaDescription: `Sell a hail-damaged car in Brisbane after confirming insurer and ownership status. Request an individual quote from Caraway. Call ${BUSINESS.phoneDisplay}.`,
    h1: "Sell a Hail-Damaged Car in Brisbane",
    intro:
      "Brisbane storms leave plenty of cars with dented roofs, bonnets and panels. Caraway assesses hail-damaged cars once the owner has settled any insurer, finance or salvage position. The offer depends on the vehicle, the extent of the damage, how it drives, written-off status, completeness, location and access.",
    sections: [
      {
        heading: "When Repairing Hail Damage Doesn't Add Up",
        content:
          "Paintless dent repair is excellent on lighter hail, but heavy damage across the roof and pillars can cost more than an older car is worth. If you've kept the payout or the insurer has released the car, selling it as-is to a cash for cars buyer in Brisbane is often simpler than repairing it. Photograph every panel in good light so the dents show clearly.",
        supportLink: {
          href: "/",
          label: "Get a written offer for your car, running or not",
        },
      },
      {
        heading: "Document the Hail Damage Safely",
        content:
          "Photograph the roof, bonnet, boot, pillars, glass, each side, interior, odometer, and any water entry. Note cracked glass, damaged lights, exposed edges, warning lights, or electrical problems. Avoid handling broken glass or moving a vehicle that is not safe to drive merely to obtain photos.",
      },
      {
        heading: "Confirm the Insurance Position First",
        content:
          "If a claim is open, confirm whether the insurer will repair the car, declare it a total loss, take ownership of the salvage, or allow you to retain it. Also clarify any finance interest. Do not accept a separate sale until you know that you still own the vehicle and are authorised to transfer it.",
      },
      {
        heading: "How We Assess a Hail-Damaged Vehicle",
        content:
          "We consider the make, model, year, kilometres, pre-storm condition, number and severity of dents, glass and water damage, mechanical state, registration or written-off status, completeness, location, and current demand. Generic dent counts or online price bands cannot substitute for an individual assessment.",
      },
      {
        heading: "Running and Non-Running Hail-Damaged Cars",
        content:
          "A vehicle may remain mechanically sound after cosmetic hail damage, or it may also have broken glass, water entry, discharged electronics, or unrelated faults. Tell us whether it starts, rolls, steers, and brakes, and whether temporary coverings or loose glass affect safe access.",
      },
      {
        heading: "Pickup and Sale Records",
        content:
          "Pickup is included when Caraway buys and the vehicle and access match the supplied details. Bring current photo ID, ownership records, insurer correspondence, finance information, keys, and any written-off-vehicle documents. We provide a signed receipt and buyer details for your records.",
      },
    ],
    faqs: [
      {
        question: "Can I sell a hail-damaged car while an insurance claim is open?",
        answer:
          "Do not proceed until the insurer confirms the claim, ownership, and salvage position. Finance may also affect your authority to sell.",
      },
      {
        question: "Do cosmetic dents make the car a write-off?",
        answer:
          "Not automatically. That is an insurer and regulatory determination based on the individual vehicle and damage. Share any formal decision when requesting a quote.",
      },
      {
        question: "Can you collect a hail-damaged car with broken glass?",
        answer:
          "Possibly, subject to safe access and handling. Tell us about broken or loose glass and send photos so the collection requirements can be reviewed.",
      },
      {
        question: "How is a hail-damaged car valued?",
        answer:
          "The quote considers the vehicle, pre-existing and storm damage, mechanical condition, completeness, status, location, access, and current demand.",
      },
    ],
    relatedServices: [
      "damaged-cars-brisbane",
      "car-removal-brisbane",
    ],
    relatedSuburbs: ["redcliffe", "capalaba", "springwood", "logan"],
  },
  {
    slug: "sell-toyota-hilux-brisbane",
    serviceType: "Toyota HiLux buying service",
    updatedAt: "2026-10-18",
    title: "Sell a Toyota HiLux Brisbane | Vehicle Quote",
    metaDescription: `Sell a Toyota HiLux in Brisbane with an individual quote based on model, condition, kilometres, and access. Call Caraway on ${BUSINESS.phoneDisplay}.`,
    h1: "Sell a Toyota HiLux in Brisbane",
    intro:
      "HiLuxes hold their value in Queensland \u2014 even high-kilometre, worked-hard ones. Caraway assesses Toyota HiLux utes in Brisbane across every generation, cab and tray style, 2WD and 4x4. Your offer is based on the exact vehicle, kilometres, condition, modifications, ownership status, location and access.",
    sections: [
      {
        heading: "Why a HiLux Is Worth Describing Properly",
        content:
          "Accessories, service history and how the ute was used all move a HiLux offer. A canopy, bar work, a lift kit or a tray swap can help or hurt depending on the buyer, so list every modification honestly. We price utes the same way as any cash for cars job in Brisbane: from accurate details and current photos.",
        supportLink: {
          href: "/sell-my-car-brisbane",
          label: "Sell my car Brisbane: Caraway's direct buyer option",
        },
      },
      {
        heading: "HiLux Details to Include in Your Quote",
        content:
          "Provide the year, variant where known, cab and body style, engine and transmission, two- or four-wheel drive, kilometres, registration status, and service history. Photos of the VIN plate where requested, exterior, cabin, odometer, tray or tub, engine bay, tyres, and damage help distinguish the vehicle accurately.",
      },
      {
        heading: "Running, Damaged, and Work-Worn Utes",
        content:
          "We can assess running HiLuxes as well as vehicles with mechanical faults, accident or storm damage, high kilometres, worn interiors, rust, missing components, or long-term storage. Describe warning lights, leaks, engine or transmission symptoms, chassis or suspension damage, and whether the ute starts, rolls, steers, and brakes.",
      },
      {
        heading: "Trays, Canopies, and Modifications",
        content:
          "List trays, canopies, service bodies, bullbars, suspension changes, towing equipment, accessories, or mining and fleet fit-outs. Explain whether those items are included in the sale and disclose known defects or unapproved modifications. Equipment does not have a fixed added value; its condition, suitability, and demand are assessed with the vehicle.",
      },
      {
        heading: "How a HiLux Offer Is Determined",
        content:
          "The offer reflects the exact model and identity, kilometres, overall mechanical and body condition, completeness, documentation, location, access, and current demand. We do not publish model-year price promises because specification and condition can change the result substantially. The vehicle is checked against the supplied description before loading.",
      },
      {
        heading: "Finance, Business Ownership, and Pickup",
        content:
          "Clarify any finance, company, fleet, estate, insurer, or lease interest before accepting an offer. The person selling must have authority to do so. Pickup is included when Caraway buys, with timing and equipment confirmed from the ute's location, weight, condition, modifications, and safe access.",
      },
    ],
    faqs: [
      {
        question: "Do you assess non-running Toyota HiLuxes?",
        answer:
          "Yes, subject to vehicle identity, condition, ownership authority, and safe access. Explain whether the ute starts, rolls, steers, brakes, and has all wheels.",
      },
      {
        question: "Will a tray, canopy, or accessories change the quote?",
        answer:
          "They may. Include clear photos and confirm what is part of the sale. Condition, installation, suitability, and current demand determine whether equipment affects the offer.",
      },
      {
        question: "Can I sell a financed or company-owned HiLux?",
        answer:
          "Only when the finance position and authority to sell are clear. Obtain current lender or company approval documents before the sale is finalised.",
      },
      {
        question: "Is HiLux pickup included?",
        answer:
          "Pickup is included when Caraway buys and the vehicle and access match the supplied details. The collection plan is confirmed before dispatch.",
      },
    ],
    relatedServices: [
      "sell-my-car-brisbane",
      "damaged-cars-brisbane",
    ],
    relatedSuburbs: ["logan", "beenleigh", "springwood", "redcliffe"],
  },
];

export function getServicePreferredImage(
  service: ServicePage,
): ServiceImage | undefined {
  return service.sections.find((section) => section.image)?.image;
}

export const getServiceBySlug = cache(
  (slug: string): ServicePage | undefined =>
    services.find((service) => service.slug === slug),
);
