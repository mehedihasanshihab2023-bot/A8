import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Clapperboard,
  Mic2,
  Music4,
  Palette,
} from "lucide-react";
import { MediaImage } from "@/components/ui/media-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { categoryImages, categoryLabels } from "@/lib/utils";
import type { Category } from "@/types";

const iconMap = {
  camera: Camera,
  clapperboard: Clapperboard,
  mic: Mic2,
  music: Music4,
  palette: Palette,
};

export function CategoryGrid({ categories }: { categories: Category[] }) {
  if (!categories.length) return null;

  return (
    <section className="section-pad">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Browse by discipline"
          title={
            <>
              Find the room that <span className="text-brand">fits the work</span>.
            </>
          }
          description="Five kinds of creative space, one booking flow. Pick your discipline and we will pre-filter the marketplace for you."
          action={{ label: "All spaces", href: "/studios" }}
        />

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {categories.map((category, index) => {
            const Icon =
              iconMap[category.icon as keyof typeof iconMap] ?? Camera;
            return (
              <Link
                key={category.name}
                href={`/studios?category=${encodeURIComponent(category.name)}`}
                className={`group relative flex min-h-[17rem] flex-col justify-end overflow-hidden rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/50 ${
                  index === 0 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <MediaImage
                  src={categoryImages[category.name]}
                  alt={categoryLabels[category.name] ?? category.label}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 20vw"
                  className="opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10" />
                <div className="relative">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl border border-white/20 bg-black/30 text-brand backdrop-blur-md">
                      <Icon className="size-[18px]" strokeWidth={1.7} />
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/35 px-2 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white/70 backdrop-blur">
                      {category.count} spaces
                    </span>
                  </div>
                  <h3 className="font-display text-[1.65rem] leading-tight text-white">
                    {categoryLabels[category.name] ?? category.label}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[0.72rem] leading-relaxed text-white/60">
                    {category.blurb}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-brand">
                    Browse
                    <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
