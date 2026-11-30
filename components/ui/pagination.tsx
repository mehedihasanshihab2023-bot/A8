import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

function pageItems(current: number, total: number) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const items: Array<number | "…"> = [1];
  if (current > 3) items.push("…");
  for (let page = Math.max(2, current - 1); page <= Math.min(total - 1, current + 1); page++) {
    items.push(page);
  }
  if (current < total - 2) items.push("…");
  items.push(total);
  return items;
}

export function Pagination({
  currentPage,
  totalPages,
  params = {},
  path = "/studios",
}: {
  currentPage: number;
  totalPages: number;
  params?: Record<string, string | undefined>;
  path?: string;
}) {
  if (totalPages <= 1) return null;

  function href(page: number) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value && key !== "page") query.set(key, value);
    });
    if (page > 1) query.set("page", String(page));
    const suffix = query.toString();
    return suffix ? `${path}?${suffix}` : path;
  }

  return (
    <nav
      className="mt-10 flex items-center justify-center gap-1.5"
      aria-label="Pagination"
    >
      <Link
        href={href(Math.max(1, currentPage - 1))}
        aria-disabled={currentPage === 1}
        className={cn(
          "grid size-10 place-items-center rounded-full border border-line text-muted transition",
          currentPage === 1
            ? "pointer-events-none opacity-40"
            : "hover:border-brand hover:text-brand",
        )}
      >
        <ChevronLeft className="size-4" />
      </Link>
      {pageItems(currentPage, totalPages).map((item, index) =>
        item === "…" ? (
          <span key={`ellipsis-${index}`} className="px-1 text-muted">
            …
          </span>
        ) : (
          <Link
            key={item}
            href={href(item)}
            aria-current={item === currentPage ? "page" : undefined}
            className={cn(
              "grid size-10 place-items-center rounded-full border text-xs font-extrabold transition",
              item === currentPage
                ? "border-brand bg-brand text-brand-ink"
                : "border-line text-muted hover:border-brand hover:text-brand",
            )}
          >
            {item}
          </Link>
        ),
      )}
      <Link
        href={href(Math.min(totalPages, currentPage + 1))}
        aria-disabled={currentPage === totalPages}
        className={cn(
          "grid size-10 place-items-center rounded-full border border-line text-muted transition",
          currentPage === totalPages
            ? "pointer-events-none opacity-40"
            : "hover:border-brand hover:text-brand",
        )}
      >
        <ChevronRight className="size-4" />
      </Link>
    </nav>
  );
}
