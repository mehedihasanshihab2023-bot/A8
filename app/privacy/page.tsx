import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What StudioSpace collects, why we collect it, how bookings and images are handled, and the choices you have.",
};

const sections = [
  {
    title: "What we collect",
    paragraphs: [
      "We collect the information you give us when you create an account, publish a listing, request a booking, save a studio or leave a review. We also collect the small amount of technical data needed to keep you signed in and the site working.",
    ],
    items: [
      "Account details: name, email address, hashed password and optional profile photo URL.",
      "Listing details: studio description, category, location, rates, amenities, rules and uploaded images.",
      "Booking details: studio, date, start and end time, crew size, host note, totals and status history.",
      "Marketplace activity: saved studios, reviews and the pages you interact with while signed in.",
    ],
  },
  {
    title: "How we use it",
    paragraphs: [
      "Your information is used to operate the marketplace: to authenticate you, show your listings and bookings to the right people, calculate totals, send a booking to a host and keep an accurate record of what was agreed.",
      "We also use aggregated, non-identifying data — such as the number of studios or average ratings — to show marketplace stats on the home and about pages.",
    ],
  },
  {
    title: "Cookies and sessions",
    paragraphs: [
      "StudioSpace uses a single HTTPOnly session cookie to keep you signed in. It contains a signed token and is not readable by page scripts. We do not use advertising cookies or third-party tracking pixels.",
      "Signing out clears the session cookie. Clearing your browser cookies will also sign you out.",
    ],
  },
  {
    title: "Booking visibility",
    paragraphs: [
      "When you request a booking, the host receives your name, email, profile photo, crew size and the note you write. They need that information to decide whether the shoot fits their space.",
      "Your booking history is visible to you. A host sees the requests and bookings for their own studios, not your bookings at other venues.",
    ],
  },
  {
    title: "Images and uploads",
    paragraphs: [
      "Studio cover images and gallery photos are uploaded through the studio form and hosted by a third-party image service. Upload only images you have the right to use.",
      "Profile photos are stored as a URL. If you leave the field blank, the interface generates an initials avatar in your browser.",
    ],
  },
  {
    title: "Service providers",
    paragraphs: [
      "We rely on a small set of providers to run the product: Vercel for hosting the frontend, a hosted MongoDB database for marketplace records, and an image host for uploaded studio photos. These providers process data on our behalf and are not permitted to use it for their own marketing.",
    ],
  },
  {
    title: "Retention and your choices",
    paragraphs: [
      "Account, listing and booking records are kept while your account is active and for a reasonable period afterwards so that hosts, creators and auditors have a consistent history.",
      "You can update your listings at any time and remove saved studios from your wishlist. To request a copy of your data, correct your details or close your account, email support@studiospace.com.",
    ],
  },
  {
    title: "Security",
    paragraphs: [
      "Passwords are hashed by the API and never returned to the browser. Sessions use an HTTPOnly cookie, and authenticated requests are scoped to the signed-in account.",
      "No system is perfectly secure. Use a unique password and tell us promptly if you believe your account has been accessed without permission.",
    ],
  },
  {
    title: "Children and changes",
    paragraphs: [
      "StudioSpace is not intended for children. If you are not old enough to enter a contract in your jurisdiction, please do not create an account.",
      "If this policy changes in a meaningful way, we will update the date at the top of the page and, where appropriate, tell you in the product.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "Privacy questions and data requests can be sent to support@studiospace.com. We aim to reply within two working days.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={
        <>
          Privacy <span className="text-brand">Policy</span>.
        </>
      }
      description="What we collect, why we need it and who can see it. We keep the data set small because a marketplace only needs enough information to make a booking work."
      updated="30 November 2026"
      sections={sections}
      footnote="StudioSpace is a demonstration marketplace. This policy describes how the deployed demo handles data; it is not legal advice for a production launch."
    />
  );
}
