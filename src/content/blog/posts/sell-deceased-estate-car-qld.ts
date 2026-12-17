import type { RawBlogPostEntry } from "../types";
import { BUSINESS } from "@/lib/site";

export const post: RawBlogPostEntry = {
  slug: "sell-deceased-estate-car-qld",
  title: "Selling a Deceased Estate Car in QLD: TMR Steps",
  metaDescription:
    "Selling or transferring a deceased estate car in Queensland? Check who can act, the F5296 documents, registration, duty, and sale records.",
  excerpt:
    "What Queensland requires depends on whether there is a grant, a valid will, or a next-of-kin application. Confirm who has authority and which registration path applies before you agree to a sale.",
  content: [
    "A vehicle registered to someone who has died cannot be sold like an ordinary car until the person acting for the estate has confirmed their authority and what the Department of Transport and Main Roads (TMR) requires. The right documents depend on whether probate or letters of administration have been granted, whether there is a valid will, and whether a next-of-kin pathway applies.",

    "## Start with the TMR deceased-estate process",

    "Use TMR's current deceased-estate questionnaire before you arrange a transfer or cancellation. TMR may already have placed a restriction on the deceased person's registration products, and may require an original or certified copy of the death certificate or coroner's report. Keep any Registration Notice Individual Restriction letter, because it changes some of the evidence you must produce.",

    "The main form is the Application to Transact with Registration Products on behalf of a Deceased Person (F5296). An executor, administrator or eligible next of kin uses it to deal with vehicle registrations and number plates recorded in the deceased person's name. Check the form and the supporting evidence against the current TMR instructions, not an informal document list.",

    "## Who can complete the process",

    "If probate or letters of administration have been granted, the executor or administrator produces the original or certified grant and completes F5296. If an application for a grant has been made but is still pending, TMR says the deceased person's registration products cannot be finalised until the grant is issued.",

    "Where there is no grant but there is a valid will, an executor named in the will may be able to go ahead by producing the original or a certified copy of the will and completing F5296, including its statutory declaration. Where there is no will, grant or letters of administration, an eligible next of kin may be able to use the F5296 next-of-kin pathway and statutory declaration. If the estate is disputed or it is unclear who may act, sort that out with TMR and proper estate advice before the vehicle is sold.",

    "## Decide whether to transfer or cancel the registration",

    "TMR allows an authorised person to transfer the registration to another person or, where administration is not yet complete, temporarily into the estate with a nominated second registered operator. If the registration is to be cancelled, TMR says it must first be transferred from the deceased operator into the estate or to another person, so any registration refund is paid correctly. Complete the transfer or cancellation steps that apply and keep the confirmation.",

    "A transfer from a deceased estate to its personal representative or a person beneficially entitled to the vehicle may qualify for a vehicle-registration-duty exemption. A later sale to another buyer is a separate transaction. Check the current fees, duty, safety-certificate and transfer requirements for that sale. Do not assume the estate exemption carries across.",

    "## Prepare the vehicle and sale records",

    "Before you ask for quotes, write down the make, model, year, VIN, registration status, kilometres, condition, keys, location and access. Check whether finance, an insurer settlement, a written-off classification, personalised plates or another ownership issue affects the estate's authority to sell. Do not hand over the vehicle until the authorised person is satisfied with the documents, how the payment will be made, and the buyer's details.",

    "When a registered vehicle is being sold or disposed of, check whether a safety certificate is required for that particular buyer and transfer. An unregistered vehicle can be sold without a safety certificate, but the seller and buyer should sign and keep a receipt that identifies the vehicle and the sale. Moving an unregistered or unsafe vehicle is a separate issue. It may need a tow, or the permit and CTP cover that apply.",

    "## Requesting a direct-buyer quote",

    `Once the estate authority, registration status, finance and insurer position are clear, call **${BUSINESS.phoneDisplay}** or use the [online quote form](/#quote-form) for an instant quote. If the authorised person accepts Caraway's offer, towing is free and the authorised person is paid in cash before pickup. The pickup time, access, receipt and buyer details are confirmed with the authorised person before the truck is sent. It is the same quote behind Caraway's [Brisbane car-buying](/) service: a written offer first, then free towing and cash payment before pickup.`,
  ],
  faqs: [
    {
      question: "Do I always need probate to deal with the vehicle?",
      answer:
        "No. TMR has different pathways for a granted estate, an executor named in a valid will without a grant, and eligible next of kin where there is no will or grant. If probate or letters of administration have been applied for but not yet granted, TMR says finalisation must wait for the grant.",
    },
    {
      question: "Which TMR form applies to a deceased person's vehicle?",
      answer:
        "The main form is F5296, Application to Transact with Registration Products on behalf of a Deceased Person. The supporting documents and statutory declaration it needs depend on the estate pathway.",
    },
    {
      question: "Can the estate cancel the registration immediately?",
      answer:
        "TMR says the registration must first be transferred from the deceased operator into the estate or to another person before it is cancelled. That way any refund for unused registration is paid to the right person.",
    },
  ],
  date: "2026-06-16",
  updatedAt: "2026-08-07",
  reviewedAt: "2026-08-07",
  sources: [
    {
      title: "Queensland Government — transferring registration from a deceased registered operator",
      url: "https://www.qld.gov.au/transport/registration/transfer/deceased-estate",
    },
    {
      title: "Queensland Government — Application to Transact with Registration Products on behalf of a Deceased Person (F5296)",
      url: "https://www.support.transport.qld.gov.au/qt/formsdat.nsf/forms/QF5296/$file/F5296_CFD.pdf",
    },
    {
      title: "Queensland Government — cancel vehicle registration",
      url: "https://www.qld.gov.au/transport/registration/cancel",
    },
    {
      title: "Queensland Government — vehicle registration duty exemptions",
      url: "https://www.qld.gov.au/transport/registration/costs/duty/rebates",
    },
    {
      title: "Queensland Government — selling and moving unregistered vehicles",
      url: "https://www.qld.gov.au/transport/buying/unregistered/selling",
    },
    {
      title: "Queensland Government — safety certificates",
      url: "https://www.qld.gov.au/transport/registration/roadworthy",
    },
  ],
  category: "Guides",
  relatedServices: ["sell-my-car-brisbane", "car-removal-brisbane"],
  relatedSuburbs: ["north-brisbane", "logan", "ipswich"],
};
