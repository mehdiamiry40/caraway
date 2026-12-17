/**
 * Long-form homepage copy on how cash for cars works with Caraway.
 *
 * Since 17 December 2026 the homepage leads the site for "cash for cars
 * Brisbane". This is where the detail behind that headline lives: how to get
 * a quote, what moves the price, what we buy, car removal, payment and
 * paperwork. "Car removal Brisbane" belongs to /car-removal-brisbane and
 * "sell my car Brisbane" to /sell-my-car-brisbane, so those exact phrases
 * appear here only as link text pointing at their own pages. The offer is
 * stated in the owner's words: instant quote, free towing, cash payment
 * before pickup. No fixed prices and no promised pickup time.
 */

export interface HomeContentSection {
  heading: string;
  paragraphs: string[];
  checklistItems?: string[];
  supportLink?: { href: string; label: string };
}

export const HOME_CASH_INTRO =
  "Caraway pays cash for cars in Brisbane. Tell us about your car and get an instant quote. We put the offer in writing before the truck is booked, tow the car away for free across Greater Brisbane, and pay you cash before pickup.";

export const homeCashSections: HomeContentSection[] = [
  {
    heading: "How to get a cash for cars quote in Brisbane",
    paragraphs: [
      "Call us or fill in the quote form for an instant quote. Tell us the make, model, year, rough kilometres, your suburb and the condition. Say if the car starts, rolls, steers and brakes, and if it has all its wheels and keys. Photos of each side, the inside, the odometer and any damage help us get the price right.",
      "The quote is free and you don't have to accept it. The more you tell us, the firmer the price. We put the offer in writing before anything is booked.",
    ],
    checklistItems: [
      "Make, model, variant, year, kilometres and rego status",
      "If it starts, rolls, steers and brakes, and has all its wheels and keys",
      "Known faults, warning lights, body damage, missing parts and modifications",
      "Any finance owing, insurance claim or estate involved",
      "Your suburb, and where the car is parked: driveway, garage, gate, slope or low clearance",
    ],
    supportLink: {
      href: "/blog/how-to-get-the-best-cash-for-cars-price-brisbane#give-buyers-the-full-picture",
      label: "See the full details and photo checklist",
    },
  },
  {
    heading: "What changes how much cash you get for your car",
    paragraphs: [
      "Your price depends on the make, model, age, kilometres, condition, what parts are on the car, and where it is. Brisbane demand for resale, parts and metal counts too. A complete car that can be repaired or resold is usually worth more than a stripped or burnt-out shell.",
      "Tell us about warning lights, missing parts, accident, hail or flood damage, finance owing and any insurance claim. The price only changes if the car is different from what you told us, so accurate details protect your price.",
    ],
    supportLink: {
      href: "/blog/how-much-is-my-car-worth-brisbane",
      label: "How Brisbane car values are worked out",
    },
  },
  {
    heading: "Cars we buy for cash in Brisbane",
    paragraphs: [
      "We buy sedans, hatchbacks, wagons, utes, SUVs, four-wheel drives, vans and light commercials. Running or not. Registered or not. Damaged, old, unwanted or ready for scrap. We also buy fleets, estate cars and several cars at once.",
      "We can't buy every car. We need to know the car is yours to sell, and a tow truck has to be able to reach it. If we can't help, we tell you straight away.",
    ],
  },
  {
    heading: "Car removal across Greater Brisbane",
    paragraphs: [
      "We pick up across Brisbane and nearby parts of Logan, Ipswich, Redlands and Moreton Bay. Towing is free when we buy your car, so car removal costs you nothing.",
      "We book a pickup time with you before the truck is sent. The time depends on your suburb, the car and how easy it is to reach.",
    ],
    supportLink: {
      href: "/car-removal-brisbane",
      label: "Car removal Brisbane: how free towing works",
    },
  },
  {
    heading: "How you get paid, and the check at pickup",
    paragraphs: [
      "We pay you cash before pickup. Before loading, the driver checks the car matches what you told us. You get a signed receipt with our details.",
      "Our rule for any cash for cars sale in Brisbane, with us or anyone else: don't hand over the car or the keys until you've been paid and you know who the buyer is.",
    ],
    supportLink: {
      href: "/how-it-works",
      label: "See how the quote, pickup and payment work",
    },
  },
  {
    heading: "Paperwork to have ready",
    paragraphs: [
      "Have your photo ID, every key you have, and any rego, finance, insurance, estate or ownership papers. Take your belongings out and remove the car from your toll account. You still need to do the Queensland seller steps that apply to your sale, and keep proof that you did.",
    ],
    supportLink: {
      href: "/blog/what-paperwork-to-sell-a-car-qld#at-a-glance-queensland-seller-paperwork-checklist",
      label: "Open the Queensland seller paperwork checklist",
    },
  },
];

/** Specialist pages linked from the homepage's "cars we buy" block. */
export const homeVehicleLinks = [
  { label: "Car removal Brisbane", href: "/car-removal-brisbane" },
  { label: "Sell my car Brisbane", href: "/sell-my-car-brisbane" },
  { label: "What we buy and how we pay", href: "/cash-for-cars-brisbane" },
  { label: "Scrap cars", href: "/scrap-car-removal-brisbane" },
  { label: "Damaged & flooded cars", href: "/damaged-cars-brisbane" },
  { label: "Hail-damaged cars", href: "/hail-damaged-cars-brisbane" },
  { label: "Unregistered cars", href: "/unregistered-cars-brisbane" },
  { label: "Toyota HiLux", href: "/sell-toyota-hilux-brisbane" },
] as const;
