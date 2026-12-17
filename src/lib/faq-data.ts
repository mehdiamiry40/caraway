export const faqCategories = [
  {
    category: "Price and payment",
    faqs: [
      {
        question: "What changes the price you offer for my car?",
        answer:
          "The make, model, year, condition, missing parts, who owns the car, where it is, and current demand for resale, parts or metal.",
      },
      {
        question: "How do you work out my quote?",
        answer:
          "From the details and photos you send: whether the car starts, rolls, steers and brakes, and whether the major parts are there. Ask us what could change the price before you accept.",
      },
      {
        question: "When and how do I get paid?",
        answer:
          "In cash, before pickup. Don't hand over the car until you've been paid.",
      },
      {
        question: "Can I compare another buyer's quote?",
        answer:
          "Yes. Give each buyer the same details, then compare the written price after deductions, the towing cost, how and when you get paid, and what could change the price.",
      },
    ],
  },
  {
    category: "Cars we buy",
    faqs: [
      {
        question: "What types of cars do you buy?",
        answer:
          "Old, damaged, scrap, unregistered and non-running cars, plus utes, 4WDs, SUVs, vans, trucks and fleet cars. We can't buy every car, so send us the details for an instant quote.",
      },
      {
        question: "Do I need a Roadworthy Certificate (RWC)?",
        answer:
          "We quote on a car as it is, without a Safety Certificate. Queensland rules depend on rego status, the type of buyer and any exemption, so check current TMR guidance before you sell.",
      },
      {
        question: "Do you buy unregistered cars?",
        answer:
          "Yes. You must have the right to sell it and keep the sale record. Don't drive it on the road unregistered unless you have the permit and insurance that apply. We tow it away for you.",
      },
      {
        question: "Do you buy cars that don't run?",
        answer:
          "Yes. Tell us if it rolls, steers and brakes, if it has all its wheels and keys, and if a tow truck can reach it.",
      },
      {
        question: "Can I sell a car with finance owing?",
        answer:
          "Maybe. The lender's payout and settlement instructions have to be followed. Tell us about any finance on the car, agree how the lender gets paid, and check the finance is cleared before you hand over the car.",
      },
    ],
  },
  {
    category: "How it works",
    faqs: [
      {
        question: "How does selling my car for cash work?",
        answer:
          "Send us the car's details for a free instant quote. If you accept, we put the price in writing and book a pickup time. Towing is free. We pay you cash before pickup and give you a receipt.",
      },
      {
        question: "How fast can you pick up my car?",
        answer:
          "It depends on your suburb, the car and how easy it is to reach. We book a pickup time with you when you accept the offer.",
      },
      {
        question: "Do I pay for towing or car removal?",
        answer:
          "No. Towing is free when we buy your car, and nothing comes off your price for it.",
      },
      {
        question: "What paperwork do I need?",
        answer:
          "Your photo ID and any rego, finance, insurance, estate or ownership papers that apply. Keep your signed receipt and proof of the seller's TMR steps you complete.",
      },
      {
        question: "Do I need to be there at pickup?",
        answer:
          "Ask us when you book. We check ID at pickup. If someone else is acting for the owner, we need to see their authority and the right papers first. Don't assume the car can be picked up with no one there.",
      },
    ],
  },
  {
    category: "Where we pick up",
    faqs: [
      {
        question: "Can I visit your office or drop my car off?",
        answer:
          "Don't visit or deliver a car unless we've confirmed the appointment and the address with you first. We normally pick the car up from where it is.",
      },
      {
        question: "Which Brisbane areas do you cover?",
        answer:
          "Greater Brisbane, including Logan, Ipswich, Moreton Bay and Redlands. Tell us your suburb when you ask for a quote and we confirm we can pick up there.",
      },
      {
        question: "Can where the car is parked affect pickup?",
        answer:
          "Yes. Distance, low clearance, slopes, soft ground, obstacles, locked wheels, missing keys and storage-yard rules can change which truck we need, or whether we can reach the car. Tell us before you accept the offer.",
      },
      {
        question: "Do you pick up on weekends?",
        answer:
          "Weekend pickup may be available. We book the day and time with you when you accept the offer.",
      },
      {
        question: "What happens to my car after Caraway buys it?",
        answer:
          "It depends on the car. It may be resold, used for parts, or sent to a specialist for dismantling and recycling.",
      },
    ],
  },
];

export const allFaqs = faqCategories.flatMap((category) => category.faqs);
