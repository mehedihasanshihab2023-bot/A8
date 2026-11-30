"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  CalendarCheck,
  ChevronDown,
  Compass,
  Heart,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  PlusCircle,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import { useAuth } from "@/components/auth-provider";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/studios" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
];

const accountLinks = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Add New Studio", href: "/add-studio", icon: PlusCircle },
  { label: "My Studio Listings", href: "/my-listings", icon: Building2 },
  { label: "My Bookings", href: "/my-bookings", icon: CalendarCheck },
  { label: "Saved Studios", href: "/wishlist", icon: Heart },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const { user, loading, logout, loggingOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-line/80 transition-all duration-300",
        "bg-[var(--nav)] backdrop-blur-xl supports-[backdrop-filter]:bg-[var(--nav)]",
        scrolled && "shadow-[0_16px_40px_-28px_rgba(0,0,0,0.7)]",
      )}
    >
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-2 text-[0.86rem] font-semibold transition-colors",
                  active ? "text-brand" : "text-foreground/75 hover:text-foreground",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-[2px] rounded-full bg-brand transition-all duration-300",
                    active ? "w-full opacity-100" : "w-0 opacity-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 md:gap-3">
          <ThemeToggle className="hidden sm:grid" />

          {loading ? (
            <div className="hidden items-center gap-2 sm:flex">
              <div className="skeleton h-10 w-16 rounded-full" />
              <div className="skeleton h-10 w-24 rounded-full" />
            </div>
          ) : user ? (
            <div className="relative flex items-center" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                onMouseEnter={() => setMenuOpen(true)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                className="flex items-center gap-2 rounded-full border border-transparent p-1 transition hover:border-line-strong"
              >
                <Avatar
                  src={user.photoURL}
                  name={user.name}
                  className="size-9"
                  ring
                />
                <ChevronDown
                  className={cn(
                    "mr-1 hidden size-4 text-muted transition-transform duration-200 sm:block",
                    menuOpen && "rotate-180",
                  )}
                />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+0.75rem)] w-72 origin-top-right animate-fade-in rounded-2xl border border-line bg-surface p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.75)]"
                >
                  <div className="flex items-center gap-3 rounded-xl bg-surface-2/70 p-3">
                    <Avatar src={user.photoURL} name={user.name} className="size-11" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">{user.name}</p>
                      <p className="truncate text-xs text-muted">{user.email}</p>
                    </div>
                  </div>
                  <div className="my-2 h-px bg-line" />
                  {accountLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                        isActive(pathname, item.href)
                          ? "bg-brand-soft text-brand"
                          : "text-foreground/80 hover:bg-surface-2 hover:text-foreground",
                      )}
                    >
                      <item.icon className="size-4" />
                      {item.label}
                    </Link>
                  ))}
                  <div className="my-2 h-px bg-line" />
                  <button
                    type="button"
                    onClick={() => void logout()}
                    disabled={loggingOut}
                    role="menuitem"
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-500 transition-colors hover:bg-red-500/10 disabled:opacity-60"
                  >
                    {loggingOut ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <LogOut className="size-4" />
                    )}
                    {loggingOut ? "Signing out…" : "Logout"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-1 sm:flex">
              <Link
                href="/login"
                className="rounded-full px-3 py-2 text-[0.86rem] font-semibold text-foreground/80 transition hover:text-brand"
              >
                Login
              </Link>
              <Link href="/register" className="btn btn-primary">
                Register
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="grid size-10 place-items-center rounded-full border border-line-strong text-foreground lg:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 z-40 h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-background/98 backdrop-blur-2xl lg:hidden">
          <div className="container-shell flex flex-col gap-6 py-6">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-3 text-lg font-semibold",
                    isActive(pathname, link.href)
                      ? "bg-brand-soft text-brand"
                      : "text-foreground/85",
                  )}
                >
                  {link.label}
                  <Compass className="size-4 opacity-40" />
                </Link>
              ))}
            </nav>

            <div className="h-px bg-line" />

            {user ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
                  <Avatar src={user.photoURL} name={user.name} className="size-12" />
                  <div className="min-w-0">
                    <p className="truncate font-bold">{user.name}</p>
                    <p className="truncate text-xs text-muted">{user.email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {accountLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-foreground/85 hover:bg-surface-2"
                    >
                      <item.icon className="size-4 text-brand" />
                      {item.label}
                    </Link>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => void logout()}
                  className="btn btn-outline w-full hover:border-red-500/50 hover:text-red-500"
                >
                  <LogOut className="size-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link href="/login" className="btn btn-outline">
                  Login
                </Link>
                <Link href="/register" className="btn btn-primary">
                  Register
                </Link>
              </div>
            )}

            <div className="flex items-center justify-between rounded-2xl border border-line bg-surface p-4">
              <div>
                <p className="text-sm font-bold">Switch appearance</p>
                <p className="text-xs text-muted">Light or dark, your call.</p>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
