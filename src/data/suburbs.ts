export interface SuburbPage {
  slug: string;
  updatedAt?: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  regionName: string;
  localContent: string;
  serviceDetails: string;
  whyUs: string;
  nearbyAreaNames: string[];
  pickupAccessNotes: string[];
  localSellingPoints: string[];
  localFaqs: Array<{
    question: string;
    answer: string;
  }>;
  internalLinks?: Array<{
    label: string;
    href: string;
  }>;
  finalCtaText: string;
  nearbySuburbs: string[];
  relatedServices: string[];
}

/**
 * Location pages are limited to areas with demonstrated Search Console demand.
 * Copy describes coverage and the information needed to plan a collection; it
 * must not imply completed local jobs, route frequency, fleet ownership, or
 * years of local trading unless Caraway can document those claims.
 */
export const suburbs: SuburbPage[] = [
  {
    slug: "toowong",
    updatedAt: "2026-10-18",
    title: "Car Removal Toowong | Cash for Cars, Free Towing",
    metaDescription:
      "Car removal Toowong for unregistered, damaged or non-running cars. Instant quote, free towing and cash payment before pickup.",
    h1: "Cash for Cars Toowong",
    intro:
      "Get an instant quote for a car in Toowong, Auchenflower, Taringa, St Lucia, Indooroopilly or nearby inner-west suburbs. When Caraway buys your car, towing is free and you are paid in cash before pickup.",
    regionName: "Toowong and Brisbane's inner west",
    localContent:
      "Inner-west pickups often mean apartment basements, shared driveways, steep streets and little room to load. Tell us exactly where the car is parked, the clearance height, the ramp, and whether the car starts, steers and rolls. If the car is on a busy road or in restricted parking, we check there is a safe spot to load it, or whether it needs to be moved first.",
    serviceDetails:
      "Caraway quotes on registered and unregistered cars, including cars with mechanical faults, accident damage, flat tyres, missing keys or expired rego. The price depends on the year, make, model, condition, what's missing and where the car is. Have proof the car is yours to sell. Photos of the car and the parking spot avoid surprises. Toowong and the inner west get the same cash for cars Brisbane process as everywhere else we cover: an instant quote, the offer in writing, then pickup.",
    whyUs:
      "You get the price in writing before you say yes. When you accept, we book a pickup time with you and pay you cash before pickup. We check the car is yours to sell and give you a receipt with our details. We book the pickup once we know a truck can reach the car safely.",
    nearbyAreaNames: [
      "Auchenflower",
      "Taringa",
      "St Lucia",
      "Indooroopilly",
      "Paddington",
    ],
    pickupAccessNotes: [
      "Basement or stacker parking: tell us the clearance height, ramp angle and parking level, and whether the car can be moved to a bay a truck can reach.",
      "Steep driveway or narrow street: send photos of the approach, the turning space and where the car sits.",
      "Kerbside parking: check the car is legally parked and there is somewhere safe to load it.",
    ],
    localSellingPoints: [
      "Free towing",
      "Cash payment before pickup",
      "Access checked before pickup is booked",
      "Receipt with our details",
    ],
    localFaqs: [
      {
        question: "Can Caraway collect from a Toowong basement car park?",
        answer:
          "Sometimes. It depends on the clearance height, the ramp, the turning room, the parking level and whether the car rolls. Send those details before booking so we can tell you if it can be done.",
      },
      {
        question: "Can I request a quote for an unregistered car in Toowong?",
        answer:
          "Yes. Tell us the rego status, the condition and exactly where the car is parked, and have proof the car is yours. Towing is free when we buy.",
      },
      {
        question: "How soon can pickup be available in Toowong?",
        answer:
          "We book a pickup time with you. It depends on the car, the access and when you're free, so we don't promise a day until it's booked.",
      },
    ],
    internalLinks: [
      { label: "Cash for cars Brisbane", href: "/" },
      { label: "Car removal Brisbane", href: "/car-removal-brisbane" },
      { label: "Sell my car Brisbane", href: "/sell-my-car-brisbane" },
      { label: "View all service areas", href: "/locations" },
    ],
    finalCtaText:
      "Send the car's details and tell us where it is parked in Toowong. You get an instant quote and the price in writing before you decide.",
    nearbySuburbs: ["kenmore"],
    relatedServices: ["car-removal-brisbane"],
  },
  {
    slug: "logan",
    updatedAt: "2026-10-18",
    title: "Cash for Cars Logan | Instant Quote, Free Towing",
    metaDescription:
      "Cash for cars Logan: instant quote, free towing and cash payment before pickup. Tell us about your car and where it is in Logan.",
    h1: "Cash for Cars Logan",
    intro:
      "Caraway quotes on cars across Logan, including Logan Central, Woodridge, Slacks Creek, Marsden, Crestmead, Springwood and Beenleigh. When we buy your car, towing is free and you are paid in cash before pickup.",
    regionName: "Logan City",
    localContent:
      "Logan pickups range from tight residential streets and workshop yards to big suburban blocks and semi-rural properties. Tell us if the car is on concrete, gravel or soft ground, or inside a shed. Tell us if the gates and driveway are wide enough for a truck, and if the wheels turn and the car rolls. For outer Logan, the exact suburb and where the car sits help us book the pickup.",
    serviceDetails:
      "We quote on cars with expired rego, mechanical faults, body damage, high kilometres, missing keys or engines that don't run. Send the year, make, model, condition, rego status and clear photos, and have proof the car is yours. Tell us before booking about seized wheels, major structural damage or hard yard access, so we bring the right truck. Logan gets the same cash for cars Brisbane process as everywhere else we cover: an instant quote, the offer in writing, then pickup.",
    whyUs:
      "You get the price in writing before you commit. When you accept, we book a pickup time with you and pay you cash before the car leaves. You get a receipt with our details to keep with your Queensland disposal records.",
    nearbyAreaNames: [
      "Logan Central",
      "Woodridge",
      "Slacks Creek",
      "Marsden",
      "Crestmead",
    ],
    pickupAccessNotes: [
      "Yards and larger blocks: tell us the driveway surface, gate width, how firm the ground is and the turning space.",
      "Workshop pickup: give us the business hours, who to ask for, where the keys are and anything the workshop needs before it releases the car.",
      "Non-running car: tell us if it steers and rolls, if the tyres hold air and if another car is blocking it.",
    ],
    localSellingPoints: [
      "Free towing",
      "Cash payment before pickup",
      "Registered and unregistered cars",
      "Price in writing, with a receipt",
    ],
    localFaqs: [
      {
        question: "Does Caraway quote across Logan or only Logan Central?",
        answer:
          "Across the wider Logan area. Pickup depends on the exact address, the car and safe access, so we check those before you accept.",
      },
      {
        question: "Can a non-running car be collected from a Logan yard?",
        answer:
          "Often, yes. Send photos of the car and the way in, and tell us about the ground, the gate width, anything in the way, the wheels, and whether the car steers and rolls.",
      },
      {
        question: "How quickly can a Logan pickup be arranged?",
        answer:
          "We book a pickup time with you. It depends on the suburb, the car, the access and when you're free, so we don't promise a day until it's booked.",
      },
    ],
    internalLinks: [
      { label: "Cash for cars Brisbane", href: "/" },
      { label: "Car removal Brisbane", href: "/car-removal-brisbane" },
      { label: "Sell my car Brisbane", href: "/sell-my-car-brisbane" },
      { label: "View all service areas", href: "/locations" },
    ],
    finalCtaText:
      "Tell us the Logan suburb, the car's condition and how a truck gets to it. You get an instant quote and the price in writing before you decide.",
    nearbySuburbs: ["springwood", "beenleigh"],
    relatedServices: ["car-removal-brisbane"],
  },
  {
    slug: "kenmore",
    updatedAt: "2026-10-18",
    title: "Car Buyers Kenmore | Cash for Cars, Free Towing",
    metaDescription:
      "Looking for car buyers in Kenmore? Get an instant quote from Caraway, with free towing and cash payment before pickup.",
    h1: "Cash for Cars Kenmore",
    intro:
      "Caraway quotes on cars in Kenmore and nearby western suburbs, including Chapel Hill, Fig Tree Pocket, Brookfield, Bellbowrie and The Gap. When we buy your car, towing is free and you are paid in cash before pickup.",
    regionName: "Kenmore and western Brisbane",
    localContent:
      "Western-suburb homes often have sloping driveways, narrow approaches, low carports, or cars stored well back from the street. Tell us how to get from the road to the car, not just the suburb. Photos of the driveway, gates, overhead clearance, turning room and any slope show us whether a truck can reach it.",
    serviceDetails:
      "Caraway quotes on older, damaged, unregistered, high-kilometre and non-running cars. The price is based on the car and the market at the time, including condition, what's missing, where it is and the access. Tell us up front about flat tyres, no keys, locked steering, seized brakes, or a car that can't be reached from a firm driveway. Kenmore and western Brisbane get the same cash for cars Brisbane process as everywhere else we cover: an instant quote, the offer in writing, then pickup.",
    whyUs:
      "When you compare car buyers for a Kenmore car, check the written price after any costs, what the pickup involves, when you are paid, when the price can change, and who the buyer is. With Caraway the price is in writing, towing is free, and you are paid in cash before pickup. You get a receipt with our details.",
    nearbyAreaNames: [
      "Chapel Hill",
      "Fig Tree Pocket",
      "Brookfield",
      "Bellbowrie",
      "The Gap",
    ],
    pickupAccessNotes: [
      "Photograph a steep or curved driveway from the street and from where the car sits.",
      "Measure a low carport, garage or basement, and note any gates or sharp turns.",
      "If the car is off the sealed driveway, tell us the surface and how far it is from firm ground a truck can use.",
    ],
    localSellingPoints: [
      "Free towing",
      "Cash payment before pickup",
      "Hard access talked through before booking",
      "Price in writing first",
    ],
    localFaqs: [
      {
        question: "Can Caraway collect from a steep Kenmore driveway?",
        answer:
          "It depends on the slope, the surface, the turning room, the overhead clearance, where the car sits and whether it rolls. Send photos so we can check before we book.",
      },
      {
        question: "Does Caraway cover The Gap and outer western suburbs?",
        answer:
          "Yes, we take enquiries from The Gap and western Brisbane. Pickup depends on the exact address, the car and the access, and we check that before you accept an offer.",
      },
      {
        question: "What details help with a Kenmore quote?",
        answer:
          "The year, make, model, kilometres, rego status, condition and photos, plus where the car is parked and whether it starts and rolls. Have proof the car is yours.",
      },
    ],
    internalLinks: [
      { label: "Cash for cars Brisbane", href: "/" },
      { label: "Car removal Brisbane", href: "/car-removal-brisbane" },
      { label: "View all service areas", href: "/locations" },
    ],
    finalCtaText:
      "Send photos of the car and the way in with your Kenmore enquiry. You get an instant quote, and we tell you if we can pick up from that spot.",
    nearbySuburbs: ["toowong"],
    relatedServices: ["sell-my-car-brisbane", "car-removal-brisbane"],
  },
  {
    slug: "springwood",
    updatedAt: "2026-10-18",
    title: "Cash for Cars Springwood | Quote & Free Towing",
    metaDescription:
      "Cash for cars Springwood, Daisy Hill, Underwood and Rochedale South. Instant quote, free towing and cash payment before pickup.",
    h1: "Cash for Cars Springwood",
    intro:
      "Caraway quotes on cars in Springwood, Daisy Hill, Underwood, Rochedale South and nearby Logan suburbs. When we buy your car, towing is free and you are paid in cash before pickup.",
    regionName: "Springwood and north-east Logan",
    localContent:
      "A Springwood pickup might be at a house, a unit complex, a workshop, a business or the side of the road. Tell us exactly where the car is and whether there is room to load it safely away from traffic. For a gated complex or a business, tell us the access hours and who can let us in and release the car.",
    serviceDetails:
      "Caraway quotes on cars with mechanical faults, accident damage, expired rego, high kilometres or no current roadworthy. The year, make, model, condition, what's missing and the access all affect the price and the pickup. Describe a non-running car accurately: whether it steers and rolls, whether there are keys, and whether the tyres are usable. Have proof the car is yours. Springwood and north-east Logan get the same cash for cars Brisbane process as everywhere else we cover: an instant quote, the offer in writing, then pickup.",
    whyUs:
      "We sort out the price and the practical details first. A suburb name isn't enough to plan a pickup. When you accept, you know the price, the pickup time, how you are paid and which papers to keep. Towing is free when Caraway buys the car, and you are paid in cash before pickup.",
    nearbyAreaNames: [
      "Daisy Hill",
      "Underwood",
      "Rochedale South",
      "Slacks Creek",
      "Shailer Park",
    ],
    pickupAccessNotes: [
      "Unit or gated complex: tell us about gate access, visitor-bay rules, clearance and any booking rules.",
      "Workshop or business: give us the opening hours, who releases the car and where the keys are.",
      "Car near a busy road: find a safe, legal spot to load before pickup is booked.",
    ],
    localSellingPoints: [
      "Free towing",
      "Cash payment before pickup",
      "Home and workshop access checked first",
      "Price in writing first",
    ],
    localFaqs: [
      {
        question: "Can Caraway collect from a Springwood workshop?",
        answer:
          "Often, yes. Tell us the workshop's hours, who to ask for, what it needs before releasing the car, where the keys are, and any storage fees or permissions to sort out first.",
      },
      {
        question: "Can I request a quote for a damaged car in Springwood?",
        answer:
          "Yes. Describe the damage, tell us if the car starts, steers and rolls, and send clear photos. We tell you if we can buy it and pick it up.",
      },
      {
        question: "Is towing free in Springwood?",
        answer:
          "Yes. Towing is free when Caraway buys your car. We book the pickup time with you before you accept.",
      },
    ],
    internalLinks: [
      { label: "Cash for cars Brisbane", href: "/" },
      { label: "Car removal Brisbane", href: "/car-removal-brisbane" },
      { label: "View all service areas", href: "/locations" },
    ],
    finalCtaText:
      "Send the Springwood address, the car's details and how a truck gets to it. You get an instant quote and the price in writing before you commit.",
    nearbySuburbs: ["logan", "beenleigh"],
    relatedServices: ["sell-my-car-brisbane", "car-removal-brisbane"],
  },
  {
    slug: "redcliffe",
    updatedAt: "2026-11-30",
    title: "Cash for Cars Moreton Bay & Redcliffe",
    metaDescription:
      "Cash for cars Moreton Bay and Redcliffe: instant quote, free towing and cash payment before pickup. Tell us about your car and where it is.",
    h1: "Cash for Cars Redcliffe and Moreton Bay",
    intro:
      "Get an instant quote for a car in Redcliffe, Kippa-Ring, Clontarf, Margate, Scarborough, North Lakes, Caboolture or anywhere else in Moreton Bay. We check we can pick up from your exact address before you accept. Towing is free and you are paid in cash before pickup.",
    regionName: "Redcliffe and Moreton Bay",
    localContent:
      "The Redcliffe Peninsula and wider Moreton Bay area include apartment parking, home driveways, workshops and addresses a long way from central Brisbane. Tell us the suburb, exactly where the car is parked, the street or driveway access, and whether the car starts and rolls. Tell us about salt-air damage, visible rust, flood or salt-water contact and long storage, because they can change the price and how we load the car.",
    serviceDetails:
      "Caraway quotes on registered and unregistered cars, including cars with mechanical faults, rust, accident damage, flat tyres or missing keys. The price depends on the car, what's missing, where it is, the access and the current market. Have proof the car is yours. We book Moreton Bay pickups for the exact address and don't guess from the suburb name. Redcliffe and Moreton Bay get the same cash for cars Brisbane process as everywhere else we cover: an instant quote, the offer in writing, then pickup.",
    whyUs:
      "Before you accept, we write down the car's details, the price and what the pickup needs. Towing is free when Caraway buys, and you are paid in cash before pickup. You get a receipt with our details to keep with your Queensland disposal records.",
    nearbyAreaNames: [
      "Kippa-Ring",
      "Clontarf",
      "Margate",
      "North Lakes",
      "Caboolture",
    ],
    pickupAccessNotes: [
      "Peninsula apartments: tell us the basement clearance, the ramp, the parking level and whether the car can move to a bay a truck can reach.",
      "North Lakes, Caboolture and other Moreton Bay addresses: give the exact location so we can check we can pick up before booking.",
      "Tell us about heavy rust, flood exposure, seized wheels or unsafe tyres before the pickup is planned.",
    ],
    localSellingPoints: [
      "Free towing",
      "Cash payment before pickup",
      "Coastal rust and access checked before booking",
      "Receipt with our details",
    ],
    localFaqs: [
      {
        question: "Does Caraway cover the whole Moreton Bay area?",
        answer:
          "We take enquiries from Redcliffe and the wider Moreton Bay area, including North Lakes and Caboolture. Pickup depends on the exact address, the car and the access, and we check that first.",
      },
      {
        question: "Can I request a quote for a rusty coastal car?",
        answer:
          "Yes. Send photos of the rust and tell us about any corrosion, flood exposure, brake problems or long storage outdoors. Condition affects the price and how we load the car.",
      },
      {
        question: "How soon can a Redcliffe vehicle be collected?",
        answer:
          "We book a pickup time with you. It depends on the exact location, the access, the car and when you're free, so we don't promise a day until it's booked.",
      },
    ],
    internalLinks: [
      { label: "Cash for cars Brisbane", href: "/" },
      { label: "Car removal Brisbane", href: "/car-removal-brisbane" },
      { label: "View all service areas", href: "/locations" },
    ],
    finalCtaText:
      "Send the Redcliffe or Moreton Bay address, the car's condition and photos of the access. You get an instant quote and the price in writing before you decide.",
    nearbySuburbs: [],
    relatedServices: ["sell-my-car-brisbane"],
  },
  {
    slug: "capalaba",
    updatedAt: "2026-10-18",
    title: "Cash for Cars Redland City | Capalaba & Bayside",
    metaDescription:
      "Cash for cars Redland City and Capalaba: instant quote, free towing and cash payment before pickup. Tell us about your car and where it is.",
    h1: "Cash for Cars Capalaba and Brisbane Bayside",
    intro:
      "Caraway quotes on cars in Redland City, Capalaba and nearby eastern and bayside areas, including Alexandra Hills, Birkdale, Cleveland, Wynnum, Manly and Carindale. We check we can pick up from your exact address before you accept. Towing is free and you are paid in cash before pickup.",
    regionName: "Capalaba, Redlands, and Brisbane's bayside",
    localContent:
      "Eastern and bayside pickups can be from suburban driveways, unit parking, businesses, workshop yards and streets with little room to load. Tell us exactly where the car is parked and about any gates, slopes, height limits, soft ground or traffic. Tell us when you ask for a quote if the car has coastal rust, flood exposure or seized brakes, or has been stored for a long time.",
    serviceDetails:
      "Caraway quotes on older, damaged, unregistered, high-kilometre and non-running cars. The price reflects the make, model, year, condition, what's missing, where the car is and the access. Have proof the car is yours. Photos should show every side of the car, the interior, any damage, and the way from the car to the street. Capalaba, the Redlands and Brisbane's bayside get the same cash for cars Brisbane process as everywhere else we cover: an instant quote, the offer in writing, then pickup.",
    whyUs:
      "When you compare cash-for-cars buyers for a Redland City car, check the written price after any costs, what the pickup involves, when you are paid, when the price can change, and who the buyer is. With Caraway the price is in writing, towing is free, and you are paid in cash before pickup. You get a receipt with our details.",
    nearbyAreaNames: [
      "Alexandra Hills",
      "Birkdale",
      "Wynnum",
      "Manly",
      "Carindale",
    ],
    pickupAccessNotes: [
      "Workshop or yard: give us the business hours, gate access, who can release the car and exactly where it sits.",
      "Unit or townhouse parking: tell us the height clearance, the shared-access rules and a safe place to load.",
      "Bayside cars: tell us about visible rust, salt-water or flood exposure, and any seized brakes or wheels.",
    ],
    localSellingPoints: [
      "Free towing",
      "Cash payment before pickup",
      "Condition and access checked together",
      "Price in writing first",
    ],
    localFaqs: [
      {
        question: "Does Caraway quote in both Capalaba and Brisbane's bayside?",
        answer:
          "Yes. We take enquiries from Capalaba, nearby Redlands suburbs, Wynnum, Manly and eastern Brisbane. Pickup depends on the exact address, the access and the car.",
      },
      {
        question: "Can Caraway collect from a Capalaba workshop?",
        answer:
          "Often, yes. Before booking, tell us the workshop's hours, who to ask for, what it needs to release the car, where the keys are, and any storage fees or access limits.",
      },
      {
        question: "Can I get a quote for a non-running bayside car?",
        answer:
          "Yes. Tell us if it steers and rolls, what the tyres and brakes are like, any rust or flood exposure, and exactly how a truck gets to it. We tell you if we can buy it and pick it up.",
      },
    ],
    internalLinks: [
      { label: "Cash for cars Brisbane", href: "/" },
      { label: "Car removal Brisbane", href: "/car-removal-brisbane" },
      { label: "View all service areas", href: "/locations" },
    ],
    finalCtaText:
      "Send the eastern or bayside address, the car's details and photos of the access. You get an instant quote, and we tell you if we can buy the car and pick it up.",
    nearbySuburbs: [],
    relatedServices: ["sell-my-car-brisbane", "car-removal-brisbane"],
  },
  {
    slug: "beenleigh",
    updatedAt: "2026-10-18",
    title: "Cash for Cars Beenleigh | Quote & Free Towing",
    metaDescription:
      "Cash for cars Beenleigh, Eagleby, Holmview and nearby Logan suburbs. Instant quote, free towing and cash payment before pickup.",
    h1: "Cash for Cars Beenleigh",
    intro:
      "Get an instant quote for a car in Beenleigh, Eagleby, Edens Landing, Holmview, Yatala, Loganholme or nearby suburbs. When Caraway buys your car, towing is free and you are paid in cash before pickup.",
    regionName: "Beenleigh and southern Logan",
    localContent:
      "Beenleigh pickups can be from home driveways, townhouse complexes, workshops, industrial sites, or bigger blocks on the edge of Logan. Tell us where the car is parked, what surface it's on, whether a gate or building limits access, and whether the car starts, steers and rolls. For a business or workshop, tell us the access hours and who can release the car.",
    serviceDetails:
      "Caraway quotes on registered and unregistered cars, including cars with mechanical failure, body damage, missing keys, flat tyres or expired rego. The price depends on the car, its condition, what's missing, where it is and the access. Have proof the car is yours. Tell us about finance, storage fees or anyone else holding the car before you accept an offer. Beenleigh and southern Logan get the same cash for cars Brisbane process as everywhere else we cover: an instant quote, the offer in writing, then pickup.",
    whyUs:
      "You get the price in writing before pickup. A suburb name isn't a promise, so we check your address and access first. When you accept, we book a pickup time with you and pay you cash before pickup. You get a receipt with our details.",
    nearbyAreaNames: [
      "Eagleby",
      "Edens Landing",
      "Holmview",
      "Yatala",
      "Loganholme",
    ],
    pickupAccessNotes: [
      "Larger blocks: tell us the driveway surface, gate width, how firm the ground is and how far the car is from the street.",
      "Industrial or workshop sites: give us the opening hours, who releases the car, and any site induction or loading rules.",
      "Sort out finance, storage charges, or anyone else holding the car before you book a pickup.",
    ],
    localSellingPoints: [
      "Free towing",
      "Cash payment before pickup",
      "Home, workshop and yard access checked first",
      "Receipt with our details",
    ],
    localFaqs: [
      {
        question: "Can Caraway collect from a Beenleigh workshop or industrial site?",
        answer:
          "Often, yes. Tell us the site's hours, who releases the car, the access rules, where the keys are, and any fees or sign-off needed before the car can leave.",
      },
      {
        question: "Can I request a quote for an unregistered car in Beenleigh?",
        answer:
          "Yes. Tell us the rego status, the condition and the exact location, send photos, and tell us if the car starts and rolls. Have proof the car is yours.",
      },
      {
        question: "Is towing free in Beenleigh?",
        answer:
          "Yes. Towing is free when Caraway buys your car. We check safe access before you accept.",
      },
    ],
    internalLinks: [
      { label: "Cash for cars Brisbane", href: "/" },
      { label: "Car removal Brisbane", href: "/car-removal-brisbane" },
      { label: "View all service areas", href: "/locations" },
    ],
    finalCtaText:
      "Send the Beenleigh location, the car's condition and how a truck gets to it. You get an instant quote and the price in writing before you commit.",
    nearbySuburbs: ["logan", "springwood"],
    relatedServices: ["sell-my-car-brisbane", "car-removal-brisbane"],
  },
  {
    slug: "moorooka",
    updatedAt: "2026-11-30",
    title: "Cash for Cars South Brisbane & Moorooka",
    metaDescription:
      "Cash for cars South Brisbane and Moorooka: instant quote, free towing and cash payment before pickup. Tell us about your car and where it is.",
    h1: "Cash for Cars Moorooka and South Brisbane",
    intro:
      "Caraway quotes on cars in Moorooka, Rocklea, Archerfield, Annerley, Sunnybank, Mount Gravatt and nearby southside suburbs. You get the price in writing for your car and address before you accept. Towing is free and you are paid in cash before pickup.",
    regionName: "Moorooka and South Brisbane",
    localContent:
      "Southside pickups range from residential streets and under-house parking to workshop yards and industrial sites. Tell us if the car is behind a gate, on a slope, in a low garage, blocked by another car, or held by a mechanic. For Rocklea or any other flood-prone address, tell us about any water exposure, contamination, seized brakes or electrical damage. Don't assume it's a standard pickup.",
    serviceDetails:
      "Caraway quotes on older, damaged, unregistered, scrap, workshop-held, flood-affected and non-running cars. The price depends on the car, what's missing, its condition, where it is and the access. Have proof the car is yours. A car with severe damage, water exposure, no keys, locked steering or seized wheels needs clear photos and an accurate description before we can book a pickup. Moorooka and South Brisbane get the same cash for cars Brisbane process as everywhere else we cover: an instant quote, the offer in writing, then pickup.",
    whyUs:
      "We agree the car's details, the price and what the pickup needs before you accept. Towing is free when Caraway buys, and you are paid in cash before pickup. You get a receipt with our details to keep with your Queensland disposal records.",
    nearbyAreaNames: [
      "Rocklea",
      "Archerfield",
      "Annerley",
      "Sunnybank",
      "Mount Gravatt",
    ],
    pickupAccessNotes: [
      "Car held by a workshop: check who can release it, the access hours, where the keys are and whether a storage bill is still owing.",
      "Under-house or low-garage parking: tell us the height clearance, the driveway slope, the turning room and whether the car can roll outside.",
      "Flood-affected car: tell us how high the water got, any contamination, the state of the brakes and wheels, and whether the ground is firm enough for a truck.",
    ],
    localSellingPoints: [
      "Free towing",
      "Cash payment before pickup",
      "Workshop, home and industrial access checked",
      "Price in writing first",
    ],
    localFaqs: [
      {
        question: "Can Caraway collect a car from a Moorooka mechanic?",
        answer:
          "Often, yes. Before the pickup is booked, check the mechanic's hours, who releases the car, the keys, any storage charges, and that the mechanic is allowed to release it.",
      },
      {
        question: "Does the Moorooka page cover Rocklea and Mount Gravatt?",
        answer:
          "Yes. We take enquiries across Moorooka and the wider southside, including Rocklea, Sunnybank and Mount Gravatt. Pickup depends on the exact address, the car and the access.",
      },
      {
        question: "Can I get a quote for a flood-affected car?",
        answer:
          "Yes. Send photos and tell us how high the water got, any contamination, the electrics, brakes, wheels, keys and access. We tell you if we can buy it and load it safely.",
      },
    ],
    internalLinks: [
      { label: "Cash for cars Brisbane", href: "/" },
      { label: "Car removal Brisbane", href: "/car-removal-brisbane" },
      { label: "View all service areas", href: "/locations" },
    ],
    finalCtaText:
      "Send the southside address, the car's details and photos of the access. You get an instant quote, and we tell you if we can pick up before you decide.",
    nearbySuburbs: [],
    relatedServices: ["sell-my-car-brisbane", "car-removal-brisbane"],
  },
];

export function getSuburbBySlug(slug: string): SuburbPage | undefined {
  return suburbs.find((suburb) => suburb.slug === slug);
}
