import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { RequireAuth } from "@/components/require-auth";
import { WishlistView } from "@/components/wishlist/wishlist-view";

export const metadata: Metadata = {
  title: "Saved Studios",
  description:
    "Your StudioSpace shortlist — saved photo studios, stages, podcast rooms and workshops in one place.",
};

export default function WishlistPage() {
  return (
    <>
      <PageHeader
        eyebrow="Saved studios"
        title={
          <>
            The rooms you&apos;re not ready{" "}
            <span className="text-brand">to forget</span>.
          </>
        }
        description="Keep a shortlist of spaces for the next brief, the next client or the next late-night idea. Prices and ratings stay live, so you always know what you are coming back to."
      >
        <Link href="/studios" className="btn btn-primary">
          <Compass className="size-4" />
          Explore more studios
          <ArrowRight className="size-4" />
        </Link>
      </PageHeader>

      <section className="container-shell py-10">
        <RequireAuth label="Loading your saved studios…">
          <WishlistView />
        </RequireAuth>
      </section>
    </>
  );
}
