"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { MediaImage } from "@/components/ui/media-image";
import { cn } from "@/lib/utils";

export function StudioGallery({
  title,
  image,
  gallery,
  category,
}: {
  title: string;
  image: string;
  gallery: string[];
  category: string;
}) {
  const images = Array.from(new Set([image, ...(gallery ?? [])].filter(Boolean)));
  const [active, setActive] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div>
      <div className="group relative overflow-hidden rounded-2xl border border-line bg-surface">
        <Swiper
          modules={[Navigation, Pagination]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => setActive(swiper.activeIndex)}
          navigation={{
            prevEl: ".studio-prev",
            nextEl: ".studio-next",
          }}
          pagination={{ clickable: true }}
          className="gallery-swiper aspect-[16/10] w-full"
        >
          {images.map((src, index) => (
            <SwiperSlide key={`${src}-${index}`} className="relative">
              <MediaImage
                src={src}
                alt={`${title} — photo ${index + 1}`}
                sizes="(max-width: 1024px) 100vw, 66vw"
                priority={index === 0}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            </SwiperSlide>
          ))}
        </Swiper>

        <span className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur">
          <Images className="size-3.5" />
          {category}
        </span>

        <span className="pointer-events-none absolute bottom-4 right-4 z-10 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[0.65rem] font-bold text-white backdrop-blur">
          {active + 1} / {images.length}
        </span>

        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              className="studio-prev absolute left-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white opacity-0 backdrop-blur transition hover:bg-black/70 group-hover:opacity-100"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              className="studio-next absolute right-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white opacity-0 backdrop-blur transition hover:bg-black/70 group-hover:opacity-100"
            >
              <ChevronRight className="size-4" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2.5 sm:grid-cols-5">
          {images.slice(0, 5).map((src, index) => (
            <button
              key={`${src}-thumb-${index}`}
              type="button"
              onClick={() => swiperRef.current?.slideTo(index)}
              aria-label={`Show photo ${index + 1}`}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-xl border transition",
                active === index
                  ? "border-brand ring-2 ring-brand/25"
                  : "border-line opacity-70 hover:opacity-100",
              )}
            >
              <MediaImage src={src} alt="" sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
