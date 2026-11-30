"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Loader2,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { categoryLabels, cn } from "@/lib/utils";
import type { Category } from "@/types";

export type ExploreFilters = {
  q: string;
  category: string;
  sort: string;
  minRating: string;
};

const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

const ratingOptions = [
  { value: "", label: "Any rating" },
  { value: "4.5", label: "4.5+ stars" },
  { value: "4", label: "4.0+ stars" },
];

export function ExploreControls({
  categories,
  initial,
  total,
}: {
  categories: Category[];
  initial: ExploreFilters;
  total: number;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState(initial.q);

  useEffect(() => {
    setQuery(initial.q);
  }, [initial.q]);

  function navigate(next: Partial<ExploreFilters>) {
    const merged = { ...initial, ...next };
    const params = new URLSearchParams();
    if (merged.q) params.set("q", merged.q);
    if (merged.category) params.set("category", merged.category);
    if (merged.sort && merged.sort !== "newest") params.set("sort", merged.sort);
    if (merged.minRating) params.set("minRating", merged.minRating);
    const suffix = params.toString();
    startTransition(() => {
      router.push(suffix ? `/studios?${suffix}` : "/studios", { scroll: false });
    });
  }

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate({ q: query.trim() });
  }

  const filtered =
    Boolean(initial.q) ||
    Boolean(initial.category) ||
    Boolean(initial.minRating) ||
    initial.sort !== "newest";

  return (
    <div className="relative border-b border-line bg-background/90 backdrop-blur-xl">
      <div className="container-shell py-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <form onSubmit={submitSearch} className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by studio name, neighbourhood or feature…"
              aria-label="Search studios"
              className="field h-11 pl-11 pr-24"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  navigate({ q: "" });
                }}
                aria-label="Clear search"
                className="absolute right-[5.4rem] top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
            <button
              type="submit"
              className="absolute right-1 top-1/2 h-9 -translate-y-1/2 rounded-full bg-brand px-4 text-[0.7rem] font-extrabold text-brand-ink transition hover:bg-brand-strong"
            >
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted" />
              <select
                aria-label="Filter by rating"
                value={initial.minRating}
                onChange={(event) => navigate({ minRating: event.target.value })}
                className="field h-11 w-[9.5rem] py-0 pl-9 text-xs font-semibold"
              >
                {ratingOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <select
              aria-label="Sort studios"
              value={initial.sort}
              onChange={(event) => navigate({ sort: event.target.value })}
              className="field h-11 w-[10.5rem] py-0 text-xs font-semibold"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => navigate({ category: "" })}
            className={cn(
              "chip shrink-0 px-3.5 py-2 text-[0.7rem] transition",
              !initial.category &&
                "border-brand bg-brand text-brand-ink hover:bg-brand-strong",
            )}
          >
            <Sparkles className="size-3" />
            All spaces
          </button>
          {categories.map((category) => {
            const active = initial.category === category.name;
            return (
              <button
                key={category.name}
                type="button"
                onClick={() =>
                  navigate({ category: active ? "" : category.name })
                }
                className={cn(
                  "chip shrink-0 px-3.5 py-2 text-[0.7rem] transition",
                  active &&
                    "border-brand bg-brand text-brand-ink hover:bg-brand-strong",
                )}
              >
                {categoryLabels[category.name] ?? category.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 text-[0.6rem]",
                    active ? "bg-black/15" : "bg-surface-3",
                  )}
                >
                  {category.count}
                </span>
              </button>
            );
          })}
          {filtered && (
            <button
              type="button"
              onClick={() =>
                startTransition(() => router.push("/studios", { scroll: false }))
              }
              className="ml-auto inline-flex shrink-0 items-center gap-1 text-[0.7rem] font-bold text-muted hover:text-brand"
            >
              <X className="size-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="container-shell flex items-center justify-between pb-4 text-[0.7rem] font-semibold text-muted">
        <p>
          {isPending ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="size-3.5 animate-spin text-brand" />
              Updating the call sheet…
            </span>
          ) : (
            <>
              Showing{" "}
              <span className="font-extrabold text-foreground">{total}</span>{" "}
              {total === 1 ? "space" : "spaces"}
              {initial.category
                ? ` in ${categoryLabels[initial.category] ?? initial.category}`
                : ""}
            </>
          )}
        </p>
        <p className="hidden sm:block">Live listings from verified hosts</p>
      </div>

      {isPending && (
        <div className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-brand/10">
          <div className="h-full w-1/3 animate-[shimmer_1.2s_linear_infinite] bg-brand" />
        </div>
      )}
    </div>
  );
}
