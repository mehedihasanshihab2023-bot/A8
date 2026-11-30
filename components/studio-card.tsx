import Link from "next/link";
import { ArrowUpRight, MapPin, Users } from "lucide-react";
import { MediaImage } from "@/components/ui/media-image";
import { StarRating } from "@/components/ui/star-rating";
import { WishlistButton } from "@/components/wishlist-button";
import { formatMoney } from "@/lib/utils";
import type { Studio } from "@/types";

export function StudioCard({
  studio,
  onWishlistToggled,
}: {
  studio: Studio;
  onWishlistToggled?: (saved: boolean) => void;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-brand/45 hover:shadow-[0_28px_60px_-36px_rgba(0,0,0,0.6)]">
      <Link
        href={`/studios/${studio._id}`}
        className="relative block aspect-[4/3] overflow-hidden"
        aria-label={`View ${studio.title}`}
      >
        <MediaImage
          src={studio.image}
          alt={studio.title}
          className="transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
        <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[0.64rem] font-extrabold uppercase tracking-[0.1em] text-white backdrop-blur-md">
          {studio.category}
        </span>
        <WishlistButton
          studioId={studio._id}
          title={studio.title}
          className="absolute right-3.5 top-3.5"
          size="sm"
          onToggled={onWishlistToggled}
        />
        <div className="absolute bottom-3.5 left-3.5 flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-white backdrop-blur-md">
          <StarRating rating={studio.rating} size="xs" showValue />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.72rem] font-semibold text-muted">
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5 text-brand" />
            {studio.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="size-3.5 text-brand" />
            Up to {studio.capacity}
          </span>
        </div>
        <Link href={`/studios/${studio._id}`} className="mt-2.5">
          <h3 className="line-clamp-2 min-h-[3.1rem] font-display text-[1.55rem] leading-[1.05] transition-colors group-hover:text-brand">
            {studio.title}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
          {studio.overview}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-muted">
              From
            </p>
            <p className="font-display text-2xl leading-none">
              {formatMoney(studio.hourlyRate)}
              <span className="ml-1 font-sans text-[0.65rem] font-bold uppercase tracking-wider text-muted">
                / hr
              </span>
            </p>
          </div>
          <Link
            href={`/studios/${studio._id}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-2 text-[0.72rem] font-extrabold text-foreground transition hover:border-brand hover:bg-brand hover:text-brand-ink"
          >
            View Details
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
