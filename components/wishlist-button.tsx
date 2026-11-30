"use client";

import { Heart, Loader2 } from "lucide-react";
import { useWishlist } from "@/components/wishlist-provider";
import { cn } from "@/lib/utils";

export function WishlistButton({
  studioId,
  title,
  className,
  size = "md",
  onToggled,
}: {
  studioId: string;
  title?: string;
  className?: string;
  size?: "sm" | "md";
  onToggled?: (saved: boolean) => void;
}) {
  const { isSaved, toggle, pending } = useWishlist();
  const saved = isSaved(studioId);
  const busy = pending === studioId;

  return (
    <button
      type="button"
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      aria-pressed={saved}
      title={saved ? "Remove from saved studios" : "Save studio"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void toggle(studioId, title).then((saved) => {
          if (typeof saved === "boolean") onToggled?.(saved);
        });
      }}
      className={cn(
        "grid place-items-center rounded-full border backdrop-blur-md transition duration-200",
        size === "sm" ? "size-8" : "size-10",
        saved
          ? "border-red-400/50 bg-red-500/90 text-white"
          : "border-white/25 bg-black/35 text-white hover:border-white/60 hover:bg-black/55",
        className,
      )}
    >
      {busy ? (
        <Loader2 className={size === "sm" ? "size-3.5 animate-spin" : "size-4 animate-spin"} />
      ) : (
        <Heart
          className={cn(
            size === "sm" ? "size-3.5" : "size-4",
            saved && "fill-current",
          )}
        />
      )}
    </button>
  );
}
