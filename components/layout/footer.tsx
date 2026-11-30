"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/brand/logo";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/studios" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Host Your Space", href: "/add-studio" },
];

const categoryLinks = [
  { label: "Photo Studios", href: "/studios?category=Photo%20Studio" },
  { label: "Sound Stages", href: "/studios?category=Film%20Stage" },
  { label: "Podcast Rooms", href: "/studios?category=Podcast%20Lounge" },
  { label: "Music Suites", href: "/studios?category=Music%20Suite" },
  { label: "Art Workshops", href: "/studios?category=Workshop" },
];

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
    </svg>
  );
}

function InstagramLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="5.4" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="1.8" y="4.8" width="20.4" height="14.4" rx="4.2" />
      <path d="m10 9.3 5 2.7-5 2.7V9.3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Enter a valid email address to join the studio letter.");
      return;
    }
    try {
      window.localStorage.setItem("studiospace:newsletter", email.trim());
    } catch {
      // Storage is optional — never block a subscription on it.
    }
    toast.success("You're on the list. Studio drops, new spaces and host tips ahead.");
    setEmail("");
  }

  return (
    <footer className="relative mt-16 border-t border-line bg-surface/45">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
      <div className="container-shell pb-8 pt-14 md:pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              A peer-to-peer marketplace for creative space. Book cyc walls, sound
              stages, podcast lounges and music suites by the hour — or turn the
              space you already own into your next production hub.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="StudioSpace on X"
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:bg-brand hover:text-brand-ink"
              >
                <XLogo className="size-[15px]" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="StudioSpace on Instagram"
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:bg-brand hover:text-brand-ink"
              >
                <InstagramLogo className="size-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="StudioSpace on YouTube"
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:bg-brand hover:text-brand-ink"
              >
                <YoutubeLogo className="size-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="StudioSpace on LinkedIn"
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:bg-brand hover:text-brand-ink"
              >
                <LinkedinLogo className="size-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-foreground">
                Explore
              </h3>
              <ul className="mt-5 space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-foreground">
                Categories
              </h3>
              <ul className="mt-5 space-y-3">
                {categoryLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-foreground">
                Your account
              </h3>
              <ul className="mt-5 space-y-3">
                {[
                  ["Dashboard", "/dashboard"],
                  ["My Bookings", "/my-bookings"],
                  ["My Listings", "/my-listings"],
                  ["Saved Studios", "/wishlist"],
                  ["Login", "/login"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-muted transition hover:text-brand"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <span className="eyebrow">The Studio Letter</span>
              <h3 className="mt-3 font-display text-2xl leading-tight">
                New spaces, straight to your inbox.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                One thoughtful email a month. Fresh listings, host playbooks and
                production inspiration. No noise.
              </p>
              <form onSubmit={subscribe} className="mt-4 space-y-2.5">
                <label className="relative block">
                  <span className="sr-only">Email address</span>
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@studio.com"
                    className="field pl-10"
                    required
                  />
                </label>
                <button type="submit" className="btn btn-primary w-full">
                  Subscribe
                  <ArrowRight className="size-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} StudioSpace. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Made for creators, by creators.</span>
            <Link href="/terms" className="transition hover:text-brand">
              Terms of Service
            </Link>
            <Link href="/privacy" className="transition hover:text-brand">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
