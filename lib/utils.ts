import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { BookingStatus } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatCompact(value: number) {
  return new Intl.NumberFormat("en-US", { notation: "compact" }).format(value);
}

export function parseLocalDate(value: string) {
  return new Date(`${value}T00:00:00`);
}

export function formatDate(value?: string, withYear = true) {
  if (!value) return "—";
  const date = value.includes("T") ? new Date(value) : parseLocalDate(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    ...(withYear ? { year: "numeric" } : {}),
  });
}

export function formatShortDate(value?: string) {
  if (!value) return "—";
  const date = value.includes("T") ? new Date(value) : parseLocalDate(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(value: string) {
  const [hour, minute] = value.split(":").map(Number);
  if (Number.isNaN(hour)) return value;
  const suffix = hour >= 12 ? "PM" : "AM";
  const normalized = hour % 12 === 0 ? 12 : hour % 12;
  return `${normalized}:${String(minute || 0).padStart(2, "0")} ${suffix}`;
}

export function timeToMinutes(value: string) {
  const [h, m] = value.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function minutesToTime(total: number) {
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export function addDaysISO(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

export function initials(name?: string) {
  if (!name) return "SS";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export const statusStyles: Record<BookingStatus, string> = {
  Pending:
    "bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30",
  Confirmed:
    "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  Completed: "bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/30",
  Cancelled: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/25",
};

export const categoryImages: Record<string, string> = {
  "Photo Studio":
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
  "Film Stage":
    "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
  "Podcast Lounge":
    "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80",
  "Music Suite":
    "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80",
  Workshop:
    "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80",
};

export const categoryLabels: Record<string, string> = {
  "Photo Studio": "Photo Studios",
  "Film Stage": "Sound Stages",
  "Podcast Lounge": "Podcast Rooms",
  "Music Suite": "Music Suites",
  Workshop: "Art Workshops",
};
