import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth-provider";
import { WishlistProvider } from "@/components/wishlist-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/toaster";
import { getSessionUser } from "@/lib/session";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://studiospace.vercel.app"),
  title: {
    default: "StudioSpace — Book Creative Studios by the Hour",
    template: "%s | StudioSpace",
  },
  description:
    "StudioSpace is a peer-to-peer marketplace for photo studios, film stages, podcast lounges, music suites and art workshops. Discover, compare and book creative space by the hour.",
  keywords: [
    "studio rental",
    "photo studio",
    "film stage",
    "podcast room",
    "music studio",
    "creative workspace",
    "StudioSpace",
  ],
  openGraph: {
    title: "StudioSpace — Book Creative Studios by the Hour",
    description:
      "Cyc walls, sound stages, podcast lounges and music suites. Reserved by the hour, ready when your vision is.",
    type: "website",
    siteName: "StudioSpace",
  },
  twitter: {
    card: "summary_large_image",
    title: "StudioSpace — Book Creative Studios by the Hour",
    description:
      "A peer-to-peer marketplace for creative space. Find the room your next idea deserves.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0806" },
    { media: "(prefers-color-scheme: light)", color: "#f7f1e7" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const initialUser = await getSessionUser();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${instrument.variable} min-h-screen antialiased`}
      >
        <ThemeProvider>
          <AuthProvider initialUser={initialUser}>
            <WishlistProvider>
              <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
              <Toaster />
            </WishlistProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
