import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { RequireAuth } from "@/components/require-auth";
import { StudioForm } from "@/components/studio/studio-form";

export const metadata: Metadata = {
  title: "Add New Studio",
  description:
    "Publish your photo studio, film stage, podcast lounge, music suite or workshop on StudioSpace.",
};

export default function AddStudioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Host dashboard"
        title={
          <>
            Turn your space into{" "}
            <span className="text-brand">tomorrow&apos;s shoot</span>.
          </>
        }
        description="Tell creators what makes your room special. Your owner details are attached automatically and stay read-only."
      />
      <section className="container-shell py-10">
        <RequireAuth label="Checking your host account…">
          <StudioForm mode="create" />
        </RequireAuth>
      </section>
    </>
  );
}
