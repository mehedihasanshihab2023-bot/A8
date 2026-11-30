import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { RequireAuth } from "@/components/require-auth";
import { DashboardView } from "@/components/dashboard/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Your StudioSpace workspace — upcoming shoots, host requests, listings and revenue at a glance.",
};

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dashboard"
        title={
          <>
            The whole marketplace,{" "}
            <span className="text-brand">at a glance</span>.
          </>
        }
        description="Upcoming shoot days, guest requests, live listings and the numbers that matter — without digging through five different screens."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/add-studio" className="btn btn-primary">
            <Plus className="size-4" />
            Add a studio
          </Link>
          <Link href="/studios" className="btn btn-outline">
            <Compass className="size-4" />
            Explore the marketplace
          </Link>
        </div>
      </PageHeader>

      <section className="container-shell py-10">
        <RequireAuth label="Loading your dashboard…">
          <DashboardView />
        </RequireAuth>
      </section>
    </>
  );
}
