import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of StudioSpace, including accounts, bookings, cancellations, listings and reviews.",
};

const sections = [
  {
    title: "Using StudioSpace",
    paragraphs: [
      "StudioSpace is a marketplace that helps creators discover creative space and helps hosts list rooms by the hour. By creating an account, browsing the catalogue or sending a booking request, you agree to these terms.",
      "You must provide accurate account information and keep your login credentials private. You are responsible for activity that happens under your account.",
    ],
    items: [
      "You must be old enough to enter a binding contract in your jurisdiction.",
      "One person or organisation per account. Shared logins are not allowed.",
      "Do not use the marketplace for anything unlawful, deceptive or harmful.",
    ],
  },
  {
    title: "Bookings and confirmation",
    paragraphs: [
      "A booking request is an offer to hire a space for the date, hours and crew size you select. It is not confirmed until the host accepts it. Until then the request stays Pending and the hours are not reserved.",
      "When a host confirms a request, the booking record changes to Confirmed. The studio's availability calendar is updated so the same hours cannot be booked twice.",
      "The platform shows an itemised total made up of the hourly rate, the hours requested, a service fee and the studio's stated security deposit. The same figures appear on your booking record and PDF invoice.",
    ],
  },
  {
    title: "Cancellations",
    paragraphs: [
      "A creator may cancel a pending or confirmed booking from My Bookings. A host may decline a pending request or cancel a confirmed booking from the host dashboard. The booking status changes to Cancelled and stays in both parties' history.",
      "The platform does not currently process card payments. Any refund, deposit return or direct payment arrangement is between the creator and the host unless a separate payment flow is explicitly offered at checkout.",
    ],
  },
  {
    title: "Host responsibilities",
    paragraphs: [
      "Hosts are responsible for the accuracy of their listing and for delivering the space as described. That includes photos, capacity, access details, amenities, house rules, pricing and availability.",
      "Hosts must have the right to list the space and must keep their calendar current. If a confirmed booking cannot be honoured, the host should cancel it promptly and communicate directly with the creator.",
    ],
    items: [
      "Keep photos and descriptions up to date.",
      "Honour confirmed bookings and stated access times.",
      "Disclose hazards, restrictions and equipment limits before the shoot.",
    ],
  },
  {
    title: "Creator responsibilities",
    paragraphs: [
      "Creators are responsible for the crew size, equipment and activities they bring into a space. You must follow the host's house rules and leave the room in the condition you found it.",
      "You must not sublet a booked space, exceed the stated capacity or use a studio for a purpose the host has not agreed to.",
    ],
  },
  {
    title: "Reviews and content",
    paragraphs: [
      "Ratings and reviews should reflect a real booking experience. Do not post content that is defamatory, abusive, discriminatory, misleading or illegal. We may remove content that breaks these rules or harms the marketplace.",
      "By uploading photos or text, you confirm you have the right to use them and grant StudioSpace permission to display them on the listing and related marketplace surfaces.",
    ],
  },
  {
    title: "Availability and changes",
    paragraphs: [
      "We work hard to keep the marketplace online, but we do not guarantee uninterrupted access. Features may change, and listings may be edited or removed by their owners.",
      "We may suspend or close an account that repeatedly breaks these terms, misrepresents a space or puts other users at risk.",
    ],
  },
  {
    title: "Liability",
    paragraphs: [
      "StudioSpace provides the marketplace and booking record. The physical space, equipment and on-site experience are provided by the host. To the extent permitted by law, StudioSpace is not liable for indirect or consequential losses arising from a booking.",
      "Nothing in these terms removes rights you have under applicable consumer law.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "Questions about these terms can be sent to support@studiospace.com. We aim to reply within two working days.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={
        <>
          Terms of <span className="text-brand">Service</span>.
        </>
      }
      description="The rules of the road for creators, hosts and anyone browsing the StudioSpace marketplace. Short version: be honest, respect the room and respect each other."
      updated="30 November 2026"
      sections={sections}
      footnote="This is a demonstration marketplace built for a learning project. These terms are written to be readable, not to replace professional legal advice."
    />
  );
}
