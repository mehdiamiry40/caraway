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
    title: "Car Removal Brisbane | Free Towing & Instant Quote",
    metaDescription: `Car removal Brisbane for unwanted, damaged and non-running cars. Instant quote, free towing and cash payment before pickup. Call ${BUSINESS.phoneDisplay}.`,
    h1: "Car Removal Brisbane — Free Towing",
    intro:
      "Need an unwanted, damaged or non-running car gone? Car removal in Brisbane is simple with Caraway: we buy the car and tow it away for free. Tell us about the car and where it is, get an instant quote, and we book a pickup time with you. You are paid in cash before pickup.",
    sections: [
      {
        heading: "Car Removal That Pays You",
        content:
          "You don't pay anyone to take the car away. We buy it. You get an instant quote and the price in writing. Then we tow the car for free and pay you cash before pickup. Most of our cash for cars jobs in Brisbane end this way.",
        supportLink: {
          href: "/",
          label: "Cash for cars Brisbane: how our offer works",
        },
      },
      {
        heading: "How Brisbane Car Removal Works",
        content:
          "Tell us the make, model, year, condition and suburb, and how a truck can reach the car. You get an instant quote, then the price in writing. We book a pickup time with you and bring the right truck. At pickup the driver checks the car is as you described, pays you cash, then loads it. You get a signed receipt with our details.",
        supportLink: {
          href: "/blog/tow-truck-cost-brisbane#when-a-vehicle-sale-can-include-pickup",
          label: "Free towing with a sale, or paying for a tow truck",
        },
      },
      {
        heading: "What Free Towing Means",
        content:
          "When Caraway buys your car, towing is free. Nothing comes off the price for it. We are a car buyer, not a general towing service, so we only tow cars we buy. If we can't buy the car or can't reach it safely, we tell you before a pickup is booked.",
        supportLink: {
          href: "/blog/how-to-get-the-best-cash-for-cars-price-brisbane#compare-three-vehicle-buyer-quotes",
          label: "Compare quotes after towing costs",
        },
      },
      {
        heading: "Cars That Don't Run or Are Hard to Move",
        content:
          "Tell us if the car starts, rolls, steers and brakes, and if it has all its wheels and keys. Also tell us about seized brakes, flat or missing tyres, locked steering, loose parts, fire damage or bad structural damage. We choose the truck and loading gear from what you tell us. Some cars can't be reached where they sit, so send photos.",
        supportLink: {
          href: "/unregistered-cars-brisbane",
          label: "Selling an unregistered car: quote, papers and pickup",
        },
      },
      {
        heading: "What to Tell Us About Access",
        content:
          "Photos and measurements help for underground car parks, steep or narrow driveways, backyards, soft ground, locked compounds, height limits and cars blocked in by other things. Clear a path if you can. Getting the access details right keeps your price the same and avoids a wasted trip.",
        checklistItems: [
          "Whether the car starts, rolls, steers and brakes, and whether you have the keys.",
          "Wheels and tyres: any flat or missing tyres, seized brakes or loose parts.",
          "Where the car is and the path to it: gates, turns, parked cars and anything in the way.",
          "Width and height, driveway slope, ground surface, overhead clearance and room to load.",
          "Photos from the street to the car, and measurements where space is tight.",
        ],
        image: {
          src: "/images/car-removal-brisbane-access-readiness-v1.jpg",
          alt: "Vehicle pickup-access diagram showing wheel and steering checks, gate width, height clearance, driveway slope and surface, turns, and obstacles",
          caption:
            "Show the full path from the street to the car so we can check movement, clearance, surface, turns and obstacles before booking.",
          width: 1200,
          height: 630,
        },
        supportLink: {
          href: "/blog/preparing-your-car-for-pickup#plates-rego-and-tow-truck-access",
          label: "Get the car, papers and access ready for pickup",
        },
      },
      {
        heading: "Car Removal Coverage Around Brisbane",
        content:
          "We pick up across Brisbane and nearby parts of Logan, Ipswich, Redlands and Moreton Bay. We book the pickup time with you. It depends on your suburb, the car, the access and the traffic, so we agree it with you first and don't guess from a postcode.",
        supportLink: {
          href: "/how-it-works",
          label: "See the full process: quote, pickup, payment and receipt",
        },
      },
      {
        heading: "Paperwork and What Happens After Pickup",
        content:
          "Have your photo ID, all the keys, and any registration, finance, insurer, estate or ownership papers that apply. You still do the Queensland seller steps that apply to you. After we buy a car it may be resold, used for parts, or passed on to a specialist, depending on its condition and legal status.",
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
          "Yes, when we buy your car. Towing is free and nothing comes off your price. We don't tow cars we aren't buying.",
      },
      {
        question: "Can you remove a car that does not run?",
        answer:
          "Usually, yes. Tell us if the car rolls, steers and brakes and has all its wheels, so we bring the right truck.",
      },
      {
        question: "Can you collect from a garage or backyard?",
        answer:
          "Often, yes. Send photos and measurements of the clearance, slope, ground, turns, gates and anything in the way. The truck needs safe access.",
      },
      {
        question: "What do I need at pickup?",
        answer:
          "Your photo ID, all the keys you have, and any ownership, registration, finance, insurer or estate papers that apply. Take your belongings out before the truck arrives.",
      },
      {
        question: "What's the quickest way to get rid of an old car in Brisbane?",
        answer:
          "Have your photo ID, keys, ownership or registration papers, photos of the car and the access details ready. Then check who the buyer is and get the price in writing before you book a pickup. No one can promise the fastest way, but being ready avoids delays.",
      },
      {
        question: "Which suburbs do you cover for car removal?",
        answer:
          "Brisbane and nearby parts of Logan, Ipswich, Redlands and Moreton Bay. Tell us your suburb when you ask for a quote and we confirm we can pick up there.",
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
    title: "Sell My Car Brisbane | Instant Quote, Free Towing",
    metaDescription: `Sell your car in Brisbane straight to a buyer. Instant quote, free towing, cash payment before pickup. No listings or test drives. Call ${BUSINESS.phoneDisplay}.`,
    h1: "Sell My Car Brisbane — Straight to a Buyer",
    intro:
      "Selling your car in Brisbane doesn't have to mean weeks of ads, test drives and no-shows. Caraway buys cars directly. Send the details, get an instant quote, and say yes only if it suits you. Towing is free and you are paid in cash before pickup.",
    sections: [
      {
        heading: "Selling for Cash Instead of Trading In",
        content:
          "A dealer trade-in ties your car's price to buying another car from the same yard, so it's hard to see what your old car was really worth. Selling to Caraway keeps the two apart. You get a price in writing for your car alone, cash before pickup, and you can buy your next car anywhere. It's the same process behind our cash for cars Brisbane service.",
        supportLink: {
          href: "/cash-for-cars-brisbane",
          label: "Cash for cars: what we buy and how we pay",
        },
      },
      {
        heading: "Direct Sale or Private Listing?",
        content:
          "A private listing can suit you if you're happy to clean the car, write the ad, answer enquiries, host inspections and haggle. Selling direct can suit you if you want one buyer, one price and one pickup. Before you choose, compare the money you'd end up with, the time, the paperwork and how sure the sale is.",
      },
      {
        heading: "Details That Make a Quote More Accurate",
        content:
          "Tell us the exact variant if you know it, the year, kilometres, rego status, service history, mechanical condition, body damage, warning lights, modifications, missing parts and your suburb. Recent photos of each side, the interior, the odometer and any damage help. Tell us about any finance or insurer involvement before you accept an offer.",
        image: {
          src: "/images/cash-for-cars-quote-readiness-v1.jpg",
          alt: "Vehicle quote-readiness diagram showing front, rear and side photos, the interior and odometer, visible damage, and driveway access",
          caption:
            "A full set of current photos of the car and the access helps the buyer give you an accurate quote.",
          width: 1200,
          height: 630,
        },
      },
      {
        heading: "Used Cars We Quote On",
        content:
          "Caraway quotes on used sedans, hatchbacks, wagons, utes, SUVs, four-wheel drives, vans and light commercial vehicles. Age or high kilometres don't rule a car out. The price depends on its condition, what's missing, the access and current demand. You need to show the car is yours to sell. We can't buy every car, and we tell you if we can't buy yours.",
      },
      {
        heading: "Offer, Inspection, and Pickup",
        content:
          "The quote is based on what you tell us. Before loading, the driver checks the car matches. If it does, the price stands. If something important is different, we give you a new price and you can say no. You are paid in cash before the car is loaded.",
      },
      {
        heading: "Selling a Registered or Financed Car",
        content:
          "Rego, safety certificate, finance and insurer rules depend on the car and the sale. Check the current Queensland rules that apply to you. Don't sell a car with finance owing, or agree to a lender or insurer payout arrangement, until you know who has to approve the sale and how much is owed.",
      },
    ],
    faqs: [
      {
        question: "How do I sell my car to Caraway?",
        answer:
          "Send the make, model, year, kilometres, condition, suburb and photos, or call us. You get an instant quote. If you accept, we book a pickup time, pay you cash before pickup and tow the car for free.",
      },
      {
        question: "Do I need a safety certificate?",
        answer:
          "It depends on the car's registration and the kind of sale. Check current Queensland guidance for your situation before pickup. That step is yours as the seller, and Caraway can't do it for you.",
      },
      {
        question: "Can I sell a car with finance owing?",
        answer:
          "Only once the finance is sorted out and you have the right to sell. Get an up-to-date payout figure from your lender and tell us about it before you accept an offer.",
      },
      {
        question: "Can the offer change at pickup?",
        answer:
          "Only if the car or the access is different from what you told us. If that happens, you can say no to the new price.",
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
    // Restored 8 December 2026. Since 17 December 2026 the homepage leads the
    // site for "cash for cars Brisbane", and this is the detail page behind
    // it: what we buy, what sets the price and how you are paid. Its title,
    // H1 and description say "cash for cars in Brisbane" so the two pages do
    // not compete. See src/lib/service-consolidation.ts for the history.
    slug: "cash-for-cars-brisbane",
    serviceType: "Cash for cars vehicle buying service",
    updatedAt: "2026-12-17",
    title: "Cash for Cars in Brisbane: What We Buy, How We Pay",
    metaDescription: `How cash for cars works in Brisbane with Caraway: what we buy, what sets your price and how you are paid. Instant quote, free towing. Call ${BUSINESS.phoneDisplay}.`,
    h1: "Cash for Cars in Brisbane — What We Buy and How We Pay",
    intro:
      "Want cash for a car in Brisbane without advertising it or haggling with strangers? Caraway buys cars directly from their owners across Greater Brisbane. Tell us about the car and get an instant quote. We put the offer in writing, tow the car for free, and pay you cash before pickup, with a signed receipt.",
    sections: [
      {
        heading: "How Cash for Cars Works in Brisbane",
        content:
          "A cash for cars sale has four steps. Nothing is booked until you say yes to a price. You deal with one buyer from the first call to the receipt, so there are no ads to write and no test drives to host.",
        checklistItems: [
          "Tell us about your car: make, model, year, kilometres, condition and suburb, by form or phone.",
          "Get an instant quote, then the offer in writing before any truck is booked.",
          "We come to you at a pickup time booked with you. Towing is free.",
          "Get paid in cash before pickup, with a signed receipt and our details for your records.",
        ],
        supportLink: {
          href: "/",
          label: "Cash for cars Brisbane: get your instant quote",
        },
      },
      {
        heading: "Cars We Pay Cash For",
        content:
          "Caraway quotes on sedans, hatchbacks, wagons, utes, SUVs, four-wheel drives, vans and light commercial vehicles. The car can be running or not, registered or unregistered, damaged, old, or only fit for scrap. Condition changes the price. It doesn't stop us quoting, so tell us plainly what works and what doesn't.",
        supportLink: {
          href: "/scrap-car-removal-brisbane",
          label: "How we price old, junk and end-of-life cars",
        },
      },
      {
        heading: "What Affects Your Cash Offer",
        content:
          "The offer comes from the exact make, model and year, the kilometres, the mechanical and body condition, and whether the car is complete. Rego status, where the car is parked, how a truck can reach it, and current Brisbane demand for resale, parts and metal count too. Tell us at the start about missing parts, warning lights, accident, hail or flood damage and any finance owing. The written price holds when the car matches what you told us.",
        supportLink: {
          href: "/blog/how-much-is-my-car-worth-brisbane",
          label: "What moves a car's value in Brisbane",
        },
      },
      {
        heading: "How and When You Are Paid",
        content:
          "You are paid in cash before the car is loaded. If you'd rather a bank transfer, tell us when you accept the offer. At pickup the driver checks the car against what you told us. If it matches, the written offer stands. If something important is different, you can look at a new price or keep the car.",
        supportLink: {
          href: "/blog/how-to-avoid-cash-for-cars-scams-brisbane",
          label: "Payment, identity and receipt checks for any car buyer",
        },
      },
      {
        heading: "Brisbane Suburbs and Areas We Collect From",
        content:
          "We pick up across Greater Brisbane and nearby parts of Logan, Ipswich, Moreton Bay and the Redlands. That takes in the inner west around Toowong and Kenmore, the southside around Moorooka and Springwood, Redcliffe to the north, Capalaba to the east, and Logan and Beenleigh to the south. Towing is free, and we book the pickup time with you.",
        supportLink: {
          href: "/locations",
          label: "See every Brisbane area we cover",
        },
      },
      {
        heading: "Paperwork to Have Ready",
        content:
          "Have your photo ID, every key you have, and something that shows the car is yours to sell: rego papers, a purchase receipt, or finance, insurer or estate papers if they apply. Take your belongings out and take the car off any toll account before the truck arrives. You do the Queensland seller steps that apply to your sale and keep the confirmation with your receipt.",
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
          "Yes. You are paid in cash before the car is loaded. If you'd rather a bank transfer, tell us when you accept the offer.",
      },
      {
        question: "Do I have to accept the offer?",
        answer:
          "No. The quote is free and you don't have to accept it. Nothing is booked until you agree to the written offer.",
      },
      {
        question: "Will you buy a car that does not run or is not registered?",
        answer:
          "We quote on cars that don't run and cars that aren't registered, as well as registered, driving ones. Tell us if the car starts, rolls, steers and brakes, and where it is parked, so we bring the right truck.",
      },
      {
        question: "Is towing free with a cash for cars offer?",
        answer:
          "Yes. Towing is free when Caraway buys your car. We book the pickup time with you.",
      },
      {
        question: "Can the cash offer change on pickup day?",
        answer:
          "Only if the car is different from what you told us. If it matches, the written offer stands. If it doesn't, you can look at a new price and you are free to say no.",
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
      "Scrap car removal in Brisbane for old, junk, incomplete and end-of-life cars. Instant quote, free towing and cash payment before pickup.",
    h1: "Scrap Car Removal in Brisbane — Old & Junk Cars",
    intro:
      "Old, junk or end-of-life car taking up the driveway? Caraway buys scrap cars across Greater Brisbane and tows them away for free. The price depends on the car, what parts are left on it, its condition and where it is.",
    sections: [
      {
        heading: "Scrap Cars Still Have Value",
        content:
          "A car that will never drive again can still be worth money for its parts and metal. Scrap prices are the low end of cash for cars in Brisbane, but they are rarely zero. A complete car with its catalytic converter, wheels and battery is worth more than a stripped shell. Tell us exactly what's left on it so the price holds when the truck arrives.",
        supportLink: {
          href: "/",
          label: "Cash for cars Brisbane: get a written offer",
        },
      },
      {
        heading: "When a Car Is at the End of Its Life",
        content:
          "It may be time to scrap a car when repairs cost more than it's worth, it has major mechanical or structural damage, important parts are missing, or it has sat so long it has fallen apart. 'Old', 'junk' and 'scrap' mean much the same thing. They aren't price bands. The car can still be worth something, but you can't tell how much from its weight or age alone.",
      },
      {
        heading: "How We Price an End-of-Life Car",
        content:
          "We look at the make, model and year, whether the car is complete, the body and drivetrain, where it is, how a truck can reach it, and current demand for its parts and metal. Photos of the whole car and of anything missing or damaged matter. We don't publish price lists, because two wrecks that look alike can be worth very different amounts.",
      },
      {
        heading: "Missing Parts, Wheels or ID Plates",
        content:
          "Tell us before you get a quote if the engine, gearbox, catalytic converter, doors, wheels, keys or ID plates are missing. Tell us if the car rolls, steers and brakes. Some cars need different gear to load, and some can't be reached where they sit. Photos and measurements let us work that out before we send a truck.",
      },
      {
        heading: "Buying the Car and Picking It Up",
        content:
          "First we check we can buy the car and agree a price with you. Then we check the truck can reach it and load it safely. When we buy, towing is free.",
        supportLink: {
          href: "/car-removal-brisbane",
          label: "Car removal Brisbane: pickup and access details",
        },
      },
      {
        heading: "What Happens to an End-of-Life Car",
        content:
          "It depends on the car's condition and legal status. It may be resold, used for parts, or passed on to a specialist dismantler or metal recycler. We can't say which until we've seen the car.",
      },
      {
        heading: "ID, Ownership and Your Records",
        content:
          "Have your photo ID and any rego or ownership papers ready. Estate, abandoned-car, finance and insurer situations can need extra paperwork. We give you a signed receipt with our details. You do the Queensland seller steps that apply and keep proof of them.",
      },
    ],
    faqs: [
      {
        question: "How much is a scrap car worth in Brisbane?",
        answer:
          "It depends on the car, how complete it is, its condition, where it is and current demand for parts and metal. Send the details and photos for an instant quote.",
      },
      {
        question: "Do you buy old and junk cars as well as scrap cars?",
        answer:
          "Yes. Those words usually mean the same thing, so old, junk, incomplete and end-of-life cars all get quoted the same way.",
      },
      {
        question: "Can you collect a car with no wheels or engine?",
        answer:
          "Often, yes. Send photos and tell us how the car is sitting, so we can check we have the right gear to load it.",
      },
      {
        question: "Is towing free?",
        answer: "Yes. Towing is free when Caraway buys your car.",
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
    title: "Cash for Flooded Cars in Brisbane | Instant Quote",
    metaDescription:
      "Cash for flooded cars in Brisbane, plus accident, fire and write-off cars. Instant quote once ownership, insurance and write-off status are clear.",
    h1: "Sell a Damaged Car in Brisbane",
    intro:
      "Accident, storm, flood or fire damage, or a breakdown that isn't worth fixing, doesn't stop a car from being sold. Caraway quotes on damaged and written-off cars across Brisbane. The price depends on the damage and the car. Before you sell, make sure the car is yours to sell and any insurer or finance company is sorted out.",
    sections: [
      {
        heading: "Damaged Doesn't Mean Worthless",
        content:
          "Damaged cars are a big part of the cash for cars market in Brisbane, because repair quotes often come to more than the car is worth. We price the car as it is now: repairable, parts or scrap. Clear photos of every damaged area, and a straight answer on whether it starts, rolls and steers, get you the most accurate quote.",
        supportLink: {
          href: "/",
          label: "Cash for cars Brisbane: how we price your car",
        },
      },
      {
        heading: "Damage Details to Share for a Quote",
        content:
          "Send photos of each side, the damage, the interior, the odometer, the wheels, the engine bay if it's safe, and where the car is sitting. Tell us if it starts, rolls, steers, brakes or leaks, if the airbags have gone off, and if there are loose or sharp parts. Don't get into or move an unsafe car just to take photos.",
      },
      {
        heading: "Accident Cars and Written-Off Vehicles",
        content:
          "When an insurer writes a car off, that affects who owns the wreck and what can legally happen to it. Before you accept an offer from anyone else, check whether the insurer has taken ownership, whether you kept the car, and whether it has a written-off vehicle status. Caraway doesn't give insurance or registration advice, and we don't claim a sale will beat an insurance payout.",
      },
      {
        heading: "Flood, Fire, and Mechanical Damage",
        content:
          "Floodwater, fire, electrical faults, engine or gearbox failure and long exposure to the weather can hide hazards and change the price a lot. Tell us how high the water got, where the fire was, any contamination, what's missing, and any professional report you have. Don't start a flood or fire damaged car unless a qualified person has said it's safe.",
        supportLink: {
          href: "/blog/sell-flood-damaged-car-brisbane#document-the-water-exposure",
          label: "Flood-damaged car: safety, insurer and sale steps",
        },
      },
      {
        heading: "How Damage Affects the Offer",
        content:
          "We look at the make, model and year, how complete the car is, what it was like before the damage, what's damaged, where it is, the access and current demand. There is no reliable standard price for an accident or written-off car. The quote is based on what you tell us, and the driver checks the car against it before loading.",
      },
      {
        heading: "Safe Recovery and Pickup",
        content:
          "A damaged car may need a winch, tilt tray, skates or other loading gear. Whether we can recover it depends on the access and whether the car can be handled safely. Before you book, tell us about loose panels, leaking fluids, missing wheels, tight clearance, police holds, workshop fees or storage conditions.",
      },
      {
        heading: "Papers and Your Right to Sell",
        content:
          "Have your photo ID, ownership papers, insurer letters, finance details and any written-off vehicle documents that apply. A storage yard or workshop may also need to release the car. Caraway gives you a receipt with our details. You do the seller and registration steps that apply in Queensland.",
      },
    ],
    faqs: [
      {
        question: "Can I sell a car after an insurance write-off?",
        answer:
          "Only if you still own it and have the right to sell it. Check the insurer's settlement, who owns the wreck, any finance, and the car's written-off status before you accept an offer.",
      },
      {
        question: "Do you buy cars that cannot be driven?",
        answer:
          "Usually, yes. It depends on the damage and safe access. Tell us if the car rolls, steers, brakes or leaks, and if any damage is unstable, so we bring the right gear.",
      },
      {
        question: "How is an accident-damaged car valued?",
        answer:
          "The quote looks at the car, how complete it is, the type and extent of the damage, where it is, the access, the ownership status and current demand. Photos and honest details matter.",
      },
      {
        question: "Should I accept a buyer's offer before my insurer decides?",
        answer:
          "No. Wait for the insurer's decision, find out who owns the wreck, and sort out any finance first, so you know you can sell.",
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
      "Unregistered car removal Brisbane: instant quote, free towing and cash payment before pickup. Have your ID and proof the car is yours ready.",
    h1: "Unregistered Car Removal in Brisbane",
    intro:
      "Expired or cancelled rego doesn't stop a car from being sold. Caraway quotes on unregistered cars across Brisbane. The price depends on the car, and you need to show it's yours to sell. Towing is free when we buy, so the car never has to be driven on the road.",
    sections: [
      {
        heading: "No Rego, No Problem for the Offer",
        content:
          "An unregistered car can't legally be driven to a buyer, so pickup matters. When Caraway buys, we load the car where it sits and towing is free. Rego status is one part of the price, along with condition and what's missing. It's the same quote we give for every cash for cars job in Brisbane.",
        supportLink: {
          href: "/",
          label: "See how cash for cars Brisbane works with Caraway",
        },
      },
      {
        heading: "Unregistered Cars We Quote On",
        content:
          "We quote on cars with expired or cancelled Queensland rego, cars stored off the road, and some cars with interstate rego. The VIN or other identifiers must be readable, and the car must be yours to sell. A missing number plate or rego label doesn't prove who owns the car.",
      },
      {
        heading: "What to Send for Your Quote",
        content:
          "Send the make, model, year, the VIN if we ask for it, kilometres, condition, suburb and access, and tell us if the car starts, rolls, steers and brakes. Tell us why the rego ended and send any rego or ownership papers you have. Don't drive an unregistered car on a public road to get it picked up.",
      },
      {
        heading: "Proof of ID and Ownership",
        content:
          "Have your photo ID and the best proof you have that links you to the car. Estate, company, deceased-owner, abandoned-car, finance and insurer situations can need more paperwork. We may say no, or wait, if we can't confirm who you are or who owns the car.",
      },
      {
        heading: "Pickup From Private Property",
        content:
          "The car has to be somewhere we can legally and safely pick it up. Tell us about apartment parking, height limits, steep driveways, locked gates, soft ground, missing wheels or tight access. We book the truck once we know the car and the access.",
        supportLink: {
          href: "/blog/park-unregistered-car-street-qld#moving-an-unregistered-vehicle-check-the-exact-journey",
          label: "Queensland rules for moving an unregistered car",
        },
      },
      {
        heading: "Queensland Seller Steps",
        content:
          "The steps to transfer, cancel or record a sale depend on the rego status and your situation. Check current Queensland transport guidance for your car and keep proof of what you lodge. Caraway gives you a signed receipt with our details. We don't do your seller steps for you.",
      },
    ],
    faqs: [
      {
        question: "Can I sell a car with expired registration?",
        answer:
          "Usually, yes. Caraway quotes on the car, and you need to show it's yours to sell. Rego status, ownership papers, condition and access all affect the sale.",
      },
      {
        question: "Can I drive the unregistered car to meet the truck?",
        answer:
          "Don't drive an unregistered car on a public road unless you have confirmed you're legally allowed to. Tell us where the car is so we can plan the pickup from there.",
      },
      {
        question: "What documents do I need?",
        answer:
          "Your photo ID, and papers that show the car is yours to sell. The exact papers depend on the rego, finance, insurer, estate or company situation.",
      },
      {
        question: "Is towing free for an unregistered car?",
        answer: "Yes. Towing is free when Caraway buys the car.",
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
    title: "Hail Damaged Cars Brisbane | Quote & Free Towing",
    metaDescription: `Sell a hail-damaged car in Brisbane once your insurer and ownership are sorted. Instant quote and free towing from Caraway. Call ${BUSINESS.phoneDisplay}.`,
    h1: "Sell a Hail-Damaged Car in Brisbane",
    intro:
      "Brisbane storms leave plenty of cars with dented roofs, bonnets and panels. Caraway quotes on hail-damaged cars once you've sorted out any insurer, finance or salvage question. The price depends on the car, how bad the damage is, how it drives, its written-off status, what's missing and where it is.",
    sections: [
      {
        heading: "When Repairing Hail Damage Doesn't Add Up",
        content:
          "Paintless dent repair works well on light hail. Heavy damage across the roof and pillars can cost more to fix than an older car is worth. If you've kept the payout, or the insurer has released the car, selling it as it is to a cash for cars buyer in Brisbane is often simpler than repairing it. Photograph every panel in good light so the dents show.",
        supportLink: {
          href: "/",
          label: "Cash for cars Brisbane: get an instant quote",
        },
      },
      {
        heading: "Document the Hail Damage Safely",
        content:
          "Photograph the roof, bonnet, boot, pillars, glass, each side, the interior, the odometer and any water that got in. Note cracked glass, broken lights, sharp edges, warning lights and electrical problems. Don't handle broken glass or move a car that isn't safe to drive just to get photos.",
      },
      {
        heading: "Confirm the Insurance Position First",
        content:
          "If a claim is open, find out whether the insurer will repair the car, write it off, take the wreck, or let you keep it. Check any finance too. Don't agree to a separate sale until you know you still own the car and can sell it.",
      },
      {
        heading: "How We Price a Hail-Damaged Car",
        content:
          "We look at the make, model, year, kilometres, what the car was like before the storm, how many dents there are and how deep, glass and water damage, how it runs, its rego or written-off status, what's missing, where it is and current demand. A dent count or an online price guide can't replace a quote on your car.",
      },
      {
        heading: "Running and Non-Running Hail-Damaged Cars",
        content:
          "A car can still run well after cosmetic hail damage. It can also have broken glass, water inside, flat electronics or faults that have nothing to do with the storm. Tell us if it starts, rolls, steers and brakes, and if covers or loose glass make it hard to get to safely.",
      },
      {
        heading: "Pickup and Sale Records",
        content:
          "Towing is free when Caraway buys your car. Bring your photo ID, ownership papers, insurer letters, finance details, keys and any written-off vehicle documents. We give you a signed receipt with our details.",
      },
    ],
    faqs: [
      {
        question: "Can I sell a hail-damaged car while an insurance claim is open?",
        answer:
          "Wait until the insurer confirms the claim, who owns the car and what happens to the wreck. Finance can also affect whether you can sell.",
      },
      {
        question: "Do cosmetic dents make the car a write-off?",
        answer:
          "Not automatically. The insurer and the regulator decide that for each car. If you have a formal decision, tell us when you ask for a quote.",
      },
      {
        question: "Can you collect a hail-damaged car with broken glass?",
        answer:
          "Often, yes, if we can reach and handle it safely. Tell us about broken or loose glass and send photos so we come prepared.",
      },
      {
        question: "How is a hail-damaged car valued?",
        answer:
          "The quote looks at the car, the damage from before and from the storm, how it runs, what's missing, its status, where it is, the access and current demand.",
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
    title: "Sell a Toyota HiLux Brisbane | Instant Quote",
    metaDescription: `Sell a Toyota HiLux in Brisbane. Instant quote based on the model, condition and kilometres, with free towing. Call Caraway on ${BUSINESS.phoneDisplay}.`,
    h1: "Sell a Toyota HiLux in Brisbane",
    intro:
      "HiLuxes hold their value in Queensland, even high-kilometre ones that have worked hard. Caraway quotes on Toyota HiLux utes in Brisbane: every generation, cab and tray style, 2WD and 4x4. The price depends on the exact ute, its kilometres, condition and modifications, and where it is.",
    sections: [
      {
        heading: "Why a HiLux Is Worth Describing Properly",
        content:
          "Accessories, service history and how the ute was used all change a HiLux price. A canopy, bar work, a lift kit or a tray swap can help or hurt, depending on the buyer, so list every modification honestly. We price utes the same way as any cash for cars job in Brisbane: from accurate details and current photos.",
        supportLink: {
          href: "/sell-my-car-brisbane",
          label: "Sell my car Brisbane: Caraway's direct buyer option",
        },
      },
      {
        heading: "HiLux Details to Include in Your Quote",
        content:
          "Send the year, the variant if you know it, cab and body style, engine and gearbox, two- or four-wheel drive, kilometres, rego status and service history. Photos of the VIN plate if we ask for it, the outside, cabin, odometer, tray or tub, engine bay, tyres and any damage help us quote on the right ute.",
      },
      {
        heading: "Running, Damaged, and Work-Worn Utes",
        content:
          "We quote on running HiLuxes and on utes with mechanical faults, accident or storm damage, high kilometres, worn interiors, rust, missing parts or long periods in storage. Tell us about warning lights, leaks, engine or gearbox symptoms, chassis or suspension damage, and whether the ute starts, rolls, steers and brakes.",
      },
      {
        heading: "Trays, Canopies, and Modifications",
        content:
          "List trays, canopies, service bodies, bullbars, suspension changes, towing gear, accessories and mining or fleet fit-outs. Say whether they come with the ute, and tell us about known defects or unapproved modifications. Extras don't add a fixed amount. Their condition, fit and demand are priced along with the ute.",
      },
      {
        heading: "How We Price a HiLux",
        content:
          "The offer reflects the exact model, the kilometres, the mechanical and body condition, what's missing, the paperwork, where the ute is, the access and current demand. We don't publish prices by model year, because spec and condition can change the result a lot. The driver checks the ute against what you told us before loading.",
      },
      {
        heading: "Finance, Business Ownership, and Pickup",
        content:
          "Sort out any finance, company, fleet, estate, insurer or lease interest before you accept an offer. The person selling must have the right to sell. Towing is free when Caraway buys. We book the pickup time and the truck around the ute's location, weight, condition, modifications and access.",
      },
    ],
    faqs: [
      {
        question: "Do you buy non-running Toyota HiLuxes?",
        answer:
          "Usually, yes. It depends on the ute, your right to sell it and safe access. Tell us if it starts, rolls, steers, brakes and has all its wheels.",
      },
      {
        question: "Will a tray, canopy, or accessories change the quote?",
        answer:
          "They can. Send clear photos and tell us what comes with the ute. Condition, how it was fitted and current demand decide whether an extra changes the price.",
      },
      {
        question: "Can I sell a financed or company-owned HiLux?",
        answer:
          "Only when the finance is sorted out and you have the right to sell. Get current approval from the lender or company before the sale is finalised.",
      },
      {
        question: "Is towing free for a HiLux?",
        answer:
          "Yes. Towing is free when Caraway buys the ute. We book the pickup time with you.",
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
