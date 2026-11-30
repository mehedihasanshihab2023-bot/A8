import type { Metadata } from "next";
import { Building2, SearchX } from "lucide-react";
import { ExploreControls } from "@/components/studios/explore-controls";
import { StudioCard } from "@/components/studio-card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Pagination } from "@/components/ui/pagination";
import { serverRequestEnvelopeSafe, serverRequestSafe } from "@/lib/api";
import type { Category, Studio } from "@/types";

export const metadata: Metadata = {
  title: "Explore Studios",
  description:
    "Browse photo studios, film stages, podcast lounges, music suites and workshops by the hour. Filter by category, rating and price.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

const fallbackCategories: Category[] = [
  { name: "Photo Studio", label: "Photo Studios", icon: "camera", blurb: "", count: 0 },
  { name: "Film Stage", label: "Sound Stages", icon: "clapperboard", blurb: "", count: 0 },
  { name: "Podcast Lounge", label: "Podcast Rooms", icon: "mic", blurb: "", count: 0 },
  { name: "Music Suite", label: "Music Suites", icon: "music", blurb: "", count: 0 },
  { name: "Workshop", label: "Art Workshops", icon: "palette", blurb: "", count: 0 },
];

export default async function StudiosPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = (first(params.q) ?? "").trim();
  const category = first(params.category) ?? "";
  const sort = first(params.sort) ?? "newest";
  const minRating = first(params.minRating) ?? "";
  const page = Math.max(1, Number(first(params.page) ?? "1") || 1);

  const apiParams = new URLSearchParams({
    page: String(page),
    limit: "9",
    sort,
  });
  if (q) apiParams.set("search", q);
  if (category) apiParams.set("category", category);
  if (minRating) apiParams.set("minRating", minRating);

  const [result, categories] = await Promise.all([
    serverRequestEnvelopeSafe<Studio[]>(`/studios?${apiParams.toString()}`, 30),
    serverRequestSafe<Category[]>("/meta/categories", 300),
  ]);

  const studios = result?.data ?? [];
  const pagination = result?.pagination;
  const catalogueAvailable = Boolean(result);

  return (
    <>
      <PageHeader
        eyebrow="The marketplace"
        title={
          <>
            Find a room that works as{" "}
            <span className="text-brand">hard as you do</span>.
          </>
        }
        description="Cyc walls, blackout stages, broadcast-ready lounges and workshop benches — every listing has real photos, transparent hourly pricing and live availability."
      />

      <ExploreControls
        categories={categories?.length ? categories : fallbackCategories}
        initial={{ q, category, sort, minRating }}
        total={pagination?.total ?? studios.length}
      />

      <section className="section-pad pt-10 md:pt-12">
        <div className="container-shell">
          {!catalogueAvailable ? (
            <EmptyState
              icon={Building2}
              eyebrow="Connection cut"
              title="The catalogue is taking a quick break."
              description="We couldn't reach the studio catalogue. Check your connection and refresh, or come back in a moment."
              actionLabel="Reload the marketplace"
              actionHref="/studios"
            />
          ) : studios.length === 0 ? (
            <EmptyState
              icon={SearchX}
              eyebrow="No matches"
              title="No rooms match that brief."
              description="Try a broader search term, switch the discipline, or drop the rating filter. There are ten spaces waiting in the marketplace."
              actionLabel="Clear all filters"
              actionHref="/studios"
            />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {studios.map((studio) => (
                  <StudioCard key={studio._id} studio={studio} />
                ))}
              </div>
              <Pagination
                currentPage={pagination?.page ?? page}
                totalPages={pagination?.totalPages ?? 1}
                params={{ q, category, sort, minRating }}
              />
            </>
          )}
        </div>
      </section>
    </>
  );
}
