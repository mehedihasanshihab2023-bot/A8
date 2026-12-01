# StudioSpace

A peer-to-peer marketplace for creative space. StudioSpace lets creators find and book photo studios, film stages, podcast lounges, music suites and workshops by the hour — and lets hosts list their own rooms, manage availability and accept booking requests.

This repository contains the **Next.js 16 frontend**. It talks to a separately deployed REST API and proxies every browser request through a same-origin `/api/:path*` rewrite so the HTTPOnly auth cookie stays first-party.

## Live links

| Surface | URL |
| --- | --- |
| Frontend | https://studiospace-one-mauve.vercel.app |
| Backend API | https://assinment-8-21e4.vercel.app |
| Repository | https://github.com/mehedihasanshihab2023-bot/A8 |

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Creator / guest | `creator@studiospace.com` | `Creator123` |
| Host / studio owner | `host@studiospace.com` | `Host1234` |
| Host / studio owner | `studio@studiospace.com` | `Studio123` |

You can also register a fresh account. Passwords must be at least 6 characters and contain one uppercase and one lowercase letter.

## Pages

| Route | What it does |
| --- | --- |
| `/` | Editorial home page with hero slider, categories, featured studios, stats and testimonials |
| `/studios` | Searchable catalogue with category, price, capacity, sort and pagination |
| `/studios/[id]` | Studio detail with gallery, amenities, reviews, availability and booking modal |
| `/login`, `/register` | Credential and Google sign-in, with live password-rule feedback |
| `/dashboard` | One-screen workspace: upcoming shoots, host requests, listings and revenue |
| `/my-bookings` | Guest booking history with status tabs, cancellation and PDF invoices |
| `/my-listings` | Host portfolio with edit and delete actions |
| `/add-studio`, `/studios/edit/[id]` | Listing form with image upload/cropping and validation |
| `/wishlist` | Saved studios with live prices and one-tap removal |
| `/how-it-works`, `/about` | Marketing pages explaining the booking flow and the product |
| `/terms`, `/privacy` | Plain-language legal pages |
| `*` | Custom 404 with studio-category shortcuts |

## Features

- **Full booking lifecycle** — request, host confirm/decline, guest cancel, completed state and itemised totals.
- **Role-aware dashboard** — creators see their shoot calendar; hosts see incoming requests and revenue.
- **Wishlist** — optimistic heart toggle, server persistence and instant removal from the saved list.
- **PDF invoices** — client-side `jsPDF` invoice for any non-pending booking.
- **Studio management** — create, edit and delete listings with image upload, cropping and gallery previews.
- **Reviews and ratings** — per-studio review list and star summary.
- **Availability-aware booking** — date picker, hourly range, guest count and live total calculation.
- **Design system** — dark-first warm/amber theme, light mode, Instrument Serif + Manrope, custom components.
- **Polished states** — skeleton loaders, empty states, custom confirmation dialogs and Sonner toasts (no native alerts).
- **Responsive** — mobile navigation, sticky mobile booking bar and fluid grids.
- **Accessible basics** — labelled inputs, focus states, `aria-pressed` toggles, keyboard-dismissable modals.

## Tech stack

- Next.js 16.4 (App Router, Turbopack)
- React 19
- TypeScript 7
- Tailwind CSS v4
- next-themes (light/dark)
- Sonner (toasts)
- lucide-react (icons)
- Swiper (hero slider)
- jsPDF (invoices)

## Project structure

```text
app/                    App Router pages and layouts
components/
  auth/                 Sign-in and registration UI
  bookings/             My Bookings view
  dashboard/            Dashboard and My Listings views
  home/                 Home page sections
  layout/               Navbar and footer
  marketing/            Shared legal-page layout
  studio/               Studio detail, gallery, booking modal, listing form
  studios/              Explore filters
  ui/                   Buttons, modals, skeletons, empty states, badges
  wishlist/             Saved studios view
lib/
  api.ts                API client and server helpers
  invoice.ts            PDF invoice generator
  utils.ts              Formatting and date helpers
types/                  Shared API types
```

## Getting started

```bash
git clone https://github.com/mehedihasanshihab2023-bot/A8.git
cd A8
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

### Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable | Required | Purpose |
| --- | --- | --- |
| `API_URL` | Yes | Base URL of the StudioSpace API (proxied through `/api/:path*`) |
| `CLIENT_URLS` | Backend only | Public frontend origin allowed by the API for CORS/cookies |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | No | Enables the Google sign-in button when set |
| `MONGODB_URI` | Backend only | Database connection string — never exposed to the browser |

The frontend works without any local API: `API_URL` defaults to the deployed backend, so `npm run dev` talks to production data unless you point it elsewhere.

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # TypeScript check
```

## API integration

All browser requests go to relative `/api/*` paths. `next.config.ts` rewrites them to `${API_URL}/api/*`, which keeps the session cookie first-party and avoids hard-coded hosts in client code. Server Components use `serverRequest` from `lib/api.ts`.

Main endpoints used:

- `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`
- `GET /studios`, `GET /studios/featured`, `GET /studios/:id`, `GET /studios/:id/availability`
- `GET /studios/my-listings`, `POST /studios`, `PUT /studios/:id`, `DELETE /studios/:id`
- `POST /bookings`, `GET /bookings/my-bookings`, `GET /bookings/received`
- `PATCH /bookings/:id/cancel`, `PATCH /bookings/:id/status`
- `GET /wishlist`, `GET /wishlist/ids`, `POST /wishlist/:studioId`, `DELETE /wishlist/:studioId`
- `GET /studios/:studioId/reviews`, `POST /studios/:studioId/reviews`
- `GET /meta/categories`, `GET /meta/stats`, `POST /meta/upload`

## Deployment

Deployed on Vercel. Set `API_URL` in the Vercel project environment, then:

```bash
npx vercel --prod
```

The `/api` rewrite requires no client-side host configuration, so the same build runs locally, in preview and in production.

## License

Built as a learning project. Demo data and imagery are for presentation purposes.
