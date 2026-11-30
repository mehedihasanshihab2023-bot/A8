import Link from "next/link";
import { Aperture } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  iconOnly = false,
}: {
  className?: string;
  iconOnly?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="StudioSpace home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="relative grid size-10 place-items-center rounded-full border border-brand/35 bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-brand-ink">
        <Aperture className="size-[22px]" strokeWidth={1.7} />
        <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/5" />
      </span>
      {!iconOnly && (
        <span className="font-display text-[1.62rem] leading-none tracking-[-0.03em]">
          Studio<span className="text-brand">Space</span>
        </span>
      )}
    </Link>
  );
}
