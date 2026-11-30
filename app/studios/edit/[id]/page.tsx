import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { RequireAuth } from "@/components/require-auth";
import { StudioForm } from "@/components/studio/studio-form";
import { serverRequestSafe } from "@/lib/api";
import type { Studio } from "@/types";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const studio = await serverRequestSafe<Studio>(`/studios/${id}`, 60);
  return {
    title: studio ? `Edit — ${studio.title}` : "Edit Studio",
  };
}

export default async function EditStudioPage({ params }: PageProps) {
  const { id } = await params;
  const studio = await serverRequestSafe<Studio>(`/studios/${id}`, 0);
  if (!studio) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Host dashboard"
        title={
          <>
            Refine <span className="text-brand">{studio.title}</span>.
          </>
        }
        description="Update pricing, photos, amenities or house rules. Existing bookings keep their original terms."
      />
      <section className="container-shell py-10">
        <RequireAuth label="Opening your listing…">
          <StudioForm mode="edit" initial={studio} />
        </RequireAuth>
      </section>
    </>
  );
}
