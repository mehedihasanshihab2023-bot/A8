import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Heart } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { RequireAuth } from "@/components/require-auth";
import { MyBookingsView } from "@/components/bookings/my-bookings-view";

export const metadata: Metadata = {
  title: "My Bookings",
  description:
    "Track every studio booking, cancel a request, download an invoice and revisit the spaces you have hired.",
};

export default function MyBookingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Creator dashboard"
        title={
          <>
            Your shoot days,{" "}
            <span className="text-brand">in one place</span>.
          </>
        }
        description="Every request, confirmation and completed shoot — with live status, host details, totals and a PDF invoice when you need the paperwork."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/studios" className="btn btn-primary">
            <Compass className="size-4" />
            Find another studio
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/wishlist" className="btn btn-outline">
            <Heart className="size-4" />
            Saved studios
          </Link>
        </div>
      </PageHeader>

      <section className="container-shell py-10">
        <RequireAuth label="Loading your bookings…">
          <MyBookingsView />
        </RequireAuth>
      </section>
    </>
  );
}
