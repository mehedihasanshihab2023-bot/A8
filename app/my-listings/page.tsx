import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { RequireAuth } from "@/components/require-auth";
import { MyListingsView } from "@/components/dashboard/my-listings-view";

export const metadata: Metadata = {
  title: "My Studio Listings",
  description: "Manage the creative spaces you host on StudioSpace.",
};

export default function MyListingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Host dashboard"
        title={
          <>
            The spaces <span className="text-brand">you host</span>.
          </>
        }
        description="Every listing you own, with live pricing, booking totals and one-click edit or delete."
      >
        <Link href="/add-studio" className="btn btn-primary">
          <Plus className="size-4" />
          Add new studio
        </Link>
      </PageHeader>

      <section className="container-shell py-10">
        <RequireAuth label="Loading your studio portfolio…">
          <MyListingsView />
        </RequireAuth>
      </section>
    </>
  );
}
