"use client";

import { useState } from "react";
import { cn, initials } from "@/lib/utils";

export function Avatar({
  src,
  name,
  className,
  ring = false,
}: {
  src?: string;
  name?: string;
  className?: string;
  ring?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <span
      className={cn(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-surface-3 text-xs font-extrabold text-foreground select-none",
        ring && "ring-2 ring-brand/60 ring-offset-2 ring-offset-background",
        className,
      )}
      aria-hidden={!name}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={name ? `${name}'s avatar` : "User avatar"}
          className="size-full object-cover"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      ) : (
        <span>{initials(name)}</span>
      )}
    </span>
  );
}
