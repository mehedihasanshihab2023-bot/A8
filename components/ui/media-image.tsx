"use client";

import { useState } from "react";
import Image from "next/image";
import { Aperture } from "lucide-react";
import { cn } from "@/lib/utils";

export function MediaImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  fallbackClassName,
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallbackClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={cn(
          "grid size-full place-items-center bg-gradient-to-br from-surface-3 via-surface-2 to-surface text-brand/70",
          fallbackClassName,
        )}
      >
        <Aperture className="size-10" strokeWidth={1.2} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
      onError={() => setFailed(true)}
    />
  );
}
