"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Play, Sparkles } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const slides = [
  {
    kicker: "Photo Studio · From $65 / hr",
    title: (
      <>
        Shoot in spaces that <em className="text-brand not-italic">spark</em> ideas.
      </>
    ),
    description:
      "Cyc walls, strobe kits and daylight sets — reserved by the hour, ready when your vision is.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2200&q=85",
    location: "Banani, Dhaka",
    alt: "Cinema camera lens close-up in a dark photo studio",
  },
  {
    kicker: "Film Stage · From $95 / hr",
    title: (
      <>
        Stages built for stories <em className="text-brand not-italic">worth</em>{" "}
        telling.
      </>
    ),
    description:
      "Six-metre ceilings, silent HVAC and a rigging grid that says yes to your most ambitious shot list.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2200&q=85",
    location: "Tejgaon, Dhaka",
    alt: "Concert stage with dramatic amber lighting",
  },
  {
    kicker: "Podcast Lounge · From $26 / hr",
    title: (
      <>
        Rooms that make every voice sound{" "}
        <em className="text-brand not-italic">bigger</em>.
      </>
    ),
    description:
      "Treated walls, broadcast mics and a calm green room. Walk in with a thought, walk out with an episode.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=2200&q=85",
    location: "Gulshan, Dhaka",
    alt: "Podcast microphone in a warm, acoustically treated studio",
  },
];

export function HeroSlider() {
  return (
    <section className="hero-swiper relative isolate h-[calc(100dvh-5rem)] min-h-[620px] max-h-[860px] w-full overflow-hidden bg-black">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1100}
        loop
        autoplay={{ delay: 6800, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.kicker} className="relative h-full w-full">
            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt={slide.alt}
                className="size-full object-cover"
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,transparent_0%,rgba(0,0,0,0.35)_100%)]" />

            <div className="container-shell relative flex h-full flex-col justify-center pb-24 pt-16">
              <div className="hero-content max-w-3xl">
                <div className="mb-5 flex flex-wrap items-center gap-3 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-brand">
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-brand/10 px-3 py-1.5 backdrop-blur">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-70" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
                    </span>
                    {slide.kicker}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-white/55">
                    <MapPin className="size-3" />
                    {slide.location}
                  </span>
                </div>

                <h1 className="display max-w-3xl text-[3.1rem] leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-[5.1rem]">
                  {slide.title}
                </h1>
                <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-white/72 sm:text-lg">
                  {slide.description}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link href="/studios" className="btn btn-primary btn-lg">
                    Explore Studios
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    href="/add-studio"
                    className="btn btn-lg border border-white/30 bg-white/5 text-white backdrop-blur-md hover:border-white/60 hover:bg-white/15"
                  >
                    <Sparkles className="size-4" />
                    Host Your Space
                  </Link>
                  <Link
                    href="/how-it-works"
                    className="group inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold text-white/70 transition hover:text-white"
                  >
                    <span className="grid size-9 place-items-center rounded-full border border-white/25 transition group-hover:border-brand group-hover:text-brand">
                      <Play className="size-3.5 fill-current" />
                    </span>
                    See how it works
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="pointer-events-none absolute bottom-7 right-5 z-10 hidden items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/55 md:flex md:right-8">
        Scroll to discover
        <span className="h-px w-10 bg-white/35" />
      </div>
    </section>
  );
}
