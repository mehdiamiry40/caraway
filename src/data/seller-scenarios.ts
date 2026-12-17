export interface SellerScenario {
  id: string;
  title: string;
  description: string;
  location: string;
  vehicle: string;
}

export const sellerScenarios: SellerScenario[] = [
  {
    id: "non-running-car",
    title: "Non-running car in a carport",
    description:
      "Tell us if the car rolls and steers, if you have the keys, and if a flatbed can reach it. That tells us which truck to send.",
    location: "Chermside",
    vehicle: "Older family sedan",
  },
  {
    id: "insurance-write-off",
    title: "Insurance write-off retained by the owner",
    description:
      "Send the VIN, the written-off (WOVR) category, where the insurance claim is up to, and an honest list of the damage. Make sure the car is yours to sell before you book a pickup.",
    location: "Ipswich",
    vehicle: "Collision-damaged vehicle",
  },
  {
    id: "apartment-pickup",
    title: "Vehicle in apartment parking",
    description:
      "Tell us the height clearance, how to get to the loading bay, any body-corporate rules, and if the car rolls. Tight access can change the truck we send or the pickup time.",
    location: "Toowong",
    vehicle: "Compact hatchback",
  },
  {
    id: "deceased-estate",
    title: "Vehicle from a deceased estate",
    description:
      "The executor or administrator needs ID and the estate papers that show they can sell the car, plus any rego and finance papers.",
    location: "Indooroopilly",
    vehicle: "Estate vehicle",
  },
  {
    id: "unregistered-project",
    title: "Long-unregistered project car",
    description:
      "Keep a signed receipt with the VIN or chassis number, the sale date, the price, the car's details and both parties' details. Have it towed. Don't drive it.",
    location: "Logan",
    vehicle: "Unfinished project car",
  },
  {
    id: "multiple-vehicles",
    title: "Several vehicles on one property",
    description:
      "List each car on its own: VIN, condition, missing parts, where it sits and who owns it. Then the buyer can plan the trucks and write a clear receipt for each one.",
    location: "Caboolture",
    vehicle: "Two or more vehicles",
  },
];
