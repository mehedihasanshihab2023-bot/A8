"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ImagePlus,
  Info,
  Loader2,
  LockKeyhole,
  MapPin,
  Plus,
  Sparkles,
  Upload,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth-provider";
import { Avatar } from "@/components/ui/avatar";
import { MediaImage } from "@/components/ui/media-image";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { categoryLabels, cn, formatMoney } from "@/lib/utils";
import type { Studio } from "@/types";

const categories = [
  "Photo Studio",
  "Film Stage",
  "Podcast Lounge",
  "Music Suite",
  "Workshop",
];

const amenityOptions = [
  "Wi-Fi",
  "Cyc wall",
  "Strobe kit",
  "Blackout curtains",
  "Silent HVAC",
  "Makeup room",
  "Green room",
  "Loading dock",
  "PA system",
  "Podcast mics",
  "Mixing desk",
  "Instruments",
  "Sink",
  "Work benches",
  "Parking",
  "Elevator",
  "Catering",
  "Client lounge",
];

type FormState = {
  title: string;
  category: string;
  hourlyRate: string;
  securityDeposit: string;
  capacity: string;
  location: string;
  image: string;
  galleryText: string;
  amenities: string[];
  overview: string;
  rules: string;
};

export function StudioForm({
  mode,
  initial,
}: {
  mode: "create" | "edit";
  initial?: Studio;
}) {
  const router = useRouter();
  const { user } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormState>({
    title: initial?.title ?? "",
    category: initial?.category ?? "Photo Studio",
    hourlyRate: initial ? String(initial.hourlyRate) : "",
    securityDeposit: initial ? String(initial.securityDeposit) : "",
    capacity: initial ? String(initial.capacity) : "",
    location: initial?.location ?? "",
    image: initial?.image ?? "",
    galleryText: (initial?.gallery ?? [])
      .filter((image) => image !== initial?.image)
      .join("\n"),
    amenities: initial?.amenities ?? [],
    overview: initial?.overview ?? "",
    rules: initial?.rules ?? "",
  });
  const [customAmenity, setCustomAmenity] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function toggleAmenity(amenity: string) {
    setForm((current) => ({
      ...current,
      amenities: current.amenities.includes(amenity)
        ? current.amenities.filter((item) => item !== amenity)
        : [...current.amenities, amenity],
    }));
    setErrors((current) => {
      if (!current.amenities) return current;
      const next = { ...current };
      delete next.amenities;
      return next;
    });
  }

  function addCustomAmenity() {
    const value = customAmenity.trim();
    if (!value) return;
    if (!form.amenities.includes(value)) {
      set("amenities", [...form.amenities, value]);
    }
    setCustomAmenity("");
  }

  async function uploadImage(file: File) {
    if (!file.type.startsWith("image/")) {
      toast.error("Pick an image file (JPG, PNG or WebP).");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      toast.error("Keep the image under 4 MB so it uploads quickly.");
      return;
    }

    setUploading(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Could not read that file."));
        reader.readAsDataURL(file);
      });

      const uploaded = await apiRequest<{ url: string; thumb: string }>(
        "/meta/upload",
        {
          method: "POST",
          body: JSON.stringify({ image: dataUrl }),
        },
      );
      set("image", uploaded.url);
      toast.success("Photo uploaded to imgbb and added to your listing.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const nextErrors: Record<string, string> = {};
    if (form.title.trim().length < 4)
      nextErrors.title = "Give the space a descriptive title (4+ characters).";
    if (!categories.includes(form.category))
      nextErrors.category = "Choose a studio category.";
    if (!form.hourlyRate || Number(form.hourlyRate) <= 0)
      nextErrors.hourlyRate = "Set an hourly rate greater than $0.";
    if (form.securityDeposit === "" || Number(form.securityDeposit) < 0)
      nextErrors.securityDeposit = "Enter a deposit of $0 or more.";
    if (!form.capacity || Number(form.capacity) < 1)
      nextErrors.capacity = "Capacity must be at least 1 person.";
    if (form.location.trim().length < 3)
      nextErrors.location = "Add a neighbourhood or address.";
    if (!/^https?:\/\/.+/i.test(form.image.trim()))
      nextErrors.image = "Add a valid image URL or upload a photo.";
    if (form.amenities.length === 0)
      nextErrors.amenities = "Select at least one amenity.";
    if (form.overview.trim().length < 40)
      nextErrors.overview = "Write at least 40 characters about the space.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error("A few fields need attention before publishing.");
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`studio-${firstKey}`)?.focus();
      return;
    }

    const gallery = Array.from(
      new Set(
        [form.image.trim(), ...form.galleryText.split("\n").map((line) => line.trim())]
          .filter(Boolean)
          .filter((value) => /^https?:\/\/.+/i.test(value)),
      ),
    );

    const payload = {
      title: form.title.trim(),
      category: form.category,
      hourlyRate: Number(form.hourlyRate),
      securityDeposit: Number(form.securityDeposit),
      capacity: Number(form.capacity),
      location: form.location.trim(),
      image: form.image.trim(),
      gallery,
      amenities: form.amenities,
      overview: form.overview.trim(),
      rules: form.rules.trim(),
    };

    setSubmitting(true);
    try {
      if (mode === "create") {
        await apiRequest<Studio>("/studios", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Studio published. It is now live in the marketplace.");
      } else if (initial) {
        await apiRequest<Studio>(`/studios/${initial._id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        toast.success("Listing updated successfully.");
      }
      router.push("/my-listings");
      router.refresh();
    } catch (error) {
      const message = getErrorMessage(error);
      setFormError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  const previewTitle = form.title || "Your studio title";

  if (
    mode === "edit" &&
    initial &&
    user &&
    initial.ownerEmail.toLowerCase() !== user.email.toLowerCase()
  ) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-line bg-surface p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-red-500/10 text-red-500">
          <LockKeyhole className="size-6" />
        </span>
        <h2 className="mt-4 font-display text-3xl">This listing isn&apos;t yours</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Only the host who published “{initial.title}” can edit it. Head back to
          your own listings to make changes.
        </p>
        <Link href="/my-listings" className="btn btn-primary mt-5">
          Go to my listings
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      {formError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-600 dark:text-red-300"
        >
          <Info className="mt-0.5 size-4 shrink-0" />
          {formError}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="space-y-5">
          <section className="card-surface p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-lg bg-brand/10 text-brand">
                <Sparkles className="size-4" />
              </span>
              <div>
                <h2 className="font-display text-2xl">The basics</h2>
                <p className="text-[0.7rem] text-muted">
                  Name it, price it, place it on the map.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="studio-title" className="label">
                  Studio title *
                </label>
                <input
                  id="studio-title"
                  value={form.title}
                  onChange={(event) => set("title", event.target.value)}
                  placeholder="Northlight Cyc Wall Studio"
                  className={cn("field", errors.title && "border-red-500/60")}
                />
                {errors.title && (
                  <p className="mt-1.5 text-[0.68rem] font-semibold text-red-500">
                    {errors.title}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="studio-category" className="label">
                  Category *
                </label>
                <select
                  id="studio-category"
                  value={form.category}
                  onChange={(event) => set("category", event.target.value)}
                  className="field"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {categoryLabels[category] ?? category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="studio-capacity" className="label">
                  Max capacity *
                </label>
                <div className="relative">
                  <Users className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
                  <input
                    id="studio-capacity"
                    type="number"
                    min={1}
                    value={form.capacity}
                    onChange={(event) => set("capacity", event.target.value)}
                    placeholder="18"
                    className={cn(
                      "field pl-10",
                      errors.capacity && "border-red-500/60",
                    )}
                  />
                </div>
                {errors.capacity && (
                  <p className="mt-1.5 text-[0.68rem] font-semibold text-red-500">
                    {errors.capacity}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="studio-hourlyRate" className="label">
                  Hourly rate ($) *
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-muted">
                    $
                  </span>
                  <input
                    id="studio-hourlyRate"
                    type="number"
                    min={1}
                    step="1"
                    value={form.hourlyRate}
                    onChange={(event) => set("hourlyRate", event.target.value)}
                    placeholder="65"
                    className={cn(
                      "field pl-8",
                      errors.hourlyRate && "border-red-500/60",
                    )}
                  />
                </div>
                {errors.hourlyRate && (
                  <p className="mt-1.5 text-[0.68rem] font-semibold text-red-500">
                    {errors.hourlyRate}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="studio-securityDeposit" className="label">
                  Security deposit ($) *
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-muted">
                    $
                  </span>
                  <input
                    id="studio-securityDeposit"
                    type="number"
                    min={0}
                    step="1"
                    value={form.securityDeposit}
                    onChange={(event) => set("securityDeposit", event.target.value)}
                    placeholder="150"
                    className={cn(
                      "field pl-8",
                      errors.securityDeposit && "border-red-500/60",
                    )}
                  />
                </div>
                {errors.securityDeposit && (
                  <p className="mt-1.5 text-[0.68rem] font-semibold text-red-500">
                    {errors.securityDeposit}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="studio-location" className="label">
                  Location / address *
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
                  <input
                    id="studio-location"
                    value={form.location}
                    onChange={(event) => set("location", event.target.value)}
                    placeholder="Banani, Dhaka"
                    className={cn(
                      "field pl-10",
                      errors.location && "border-red-500/60",
                    )}
                  />
                </div>
                {errors.location && (
                  <p className="mt-1.5 text-[0.68rem] font-semibold text-red-500">
                    {errors.location}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="card-surface p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-lg bg-brand/10 text-brand">
                <ImagePlus className="size-4" />
              </span>
              <div>
                <h2 className="font-display text-2xl">Photos</h2>
                <p className="text-[0.7rem] text-muted">
                  One hero image, plus optional gallery shots.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4">
              <div>
                <label htmlFor="studio-image" className="label">
                  Hero image URL *
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="studio-image"
                    type="url"
                    value={form.image}
                    onChange={(event) => set("image", event.target.value)}
                    placeholder="https://images.unsplash.com/…"
                    className={cn(
                      "field flex-1",
                      errors.image && "border-red-500/60",
                    )}
                  />
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) void uploadImage(file);
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    disabled={uploading}
                    className="btn btn-outline shrink-0"
                  >
                    {uploading ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Upload className="size-4" />
                    )}
                    {uploading ? "Uploading…" : "Upload photo"}
                  </button>
                </div>
                {errors.image && (
                  <p className="mt-1.5 text-[0.68rem] font-semibold text-red-500">
                    {errors.image}
                  </p>
                )}
                <p className="mt-1.5 text-[0.66rem] text-muted">
                  Uploads go to imgbb through the StudioSpace API. Max 4 MB.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-[11rem_1fr]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface-2">
                  <MediaImage
                    src={form.image}
                    alt="Listing preview"
                    sizes="180px"
                  />
                </div>
                <div>
                  <label htmlFor="studio-gallery" className="label">
                    Gallery image URLs <span className="text-muted/70">(optional)</span>
                  </label>
                  <textarea
                    id="studio-gallery"
                    value={form.galleryText}
                    onChange={(event) => set("galleryText", event.target.value)}
                    placeholder={"https://…/photo-2.jpg\nhttps://…/photo-3.jpg"}
                    className="field min-h-[5.6rem] text-xs"
                  />
                  <p className="mt-1.5 text-[0.66rem] text-muted">
                    One URL per line. The hero image is added automatically.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="card-surface p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-lg bg-brand/10 text-brand">
                <Info className="size-4" />
              </span>
              <div>
                <h2 className="font-display text-2xl">The details</h2>
                <p className="text-[0.7rem] text-muted">
                  What is included, and how the space should be treated.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="studio-overview" className="label">
                  Detailed overview *
                </label>
                <textarea
                  id="studio-overview"
                  value={form.overview}
                  onChange={(event) => set("overview", event.target.value)}
                  placeholder="A 1,400 sq ft daylight studio built around a three-sided infinity cyc wall…"
                  className={cn(
                    "field min-h-32",
                    errors.overview && "border-red-500/60",
                  )}
                  maxLength={1200}
                />
                <div className="mt-1.5 flex items-center justify-between text-[0.66rem] text-muted">
                  {errors.overview ? (
                    <span className="font-semibold text-red-500">
                      {errors.overview}
                    </span>
                  ) : (
                    <span>Paint the picture — light, size, best use cases.</span>
                  )}
                  <span>{form.overview.length}/1200</span>
                </div>
              </div>

              <div>
                <span className="label">Amenities *</span>
                {errors.amenities && (
                  <p className="mb-2 text-[0.68rem] font-semibold text-red-500">
                    {errors.amenities}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {amenityOptions.map((amenity) => {
                    const active = form.amenities.includes(amenity);
                    return (
                      <button
                        key={amenity}
                        type="button"
                        onClick={() => toggleAmenity(amenity)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.7rem] font-semibold transition",
                          active
                            ? "border-brand bg-brand text-brand-ink"
                            : "border-line bg-surface text-muted hover:border-brand/50 hover:text-foreground",
                        )}
                      >
                        {active ? (
                          <Check className="size-3" />
                        ) : (
                          <Plus className="size-3" />
                        )}
                        {amenity}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <input
                    value={customAmenity}
                    onChange={(event) => setCustomAmenity(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        addCustomAmenity();
                      }
                    }}
                    placeholder="Add a custom amenity…"
                    className="field h-10 flex-1 text-xs"
                  />
                  <button
                    type="button"
                    onClick={addCustomAmenity}
                    className="btn btn-outline btn-sm"
                  >
                    Add
                  </button>
                </div>

                {form.amenities.filter(
                  (amenity) => !amenityOptions.includes(amenity),
                ).length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {form.amenities
                      .filter((amenity) => !amenityOptions.includes(amenity))
                      .map((amenity) => (
                        <span
                          key={amenity}
                          className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1.5 text-[0.7rem] font-semibold text-brand"
                        >
                          {amenity}
                          <button
                            type="button"
                            aria-label={`Remove ${amenity}`}
                            onClick={() => toggleAmenity(amenity)}
                          >
                            <X className="size-3" />
                          </button>
                        </span>
                      ))}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="studio-rules" className="label">
                  House rules <span className="text-muted/70">(optional)</span>
                </label>
                <textarea
                  id="studio-rules"
                  value={form.rules}
                  onChange={(event) => set("rules", event.target.value)}
                  placeholder="No smoking. Shoes off on the cyc. Overtime is billed in 30 minute blocks."
                  className="field min-h-20"
                  maxLength={500}
                />
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-center gap-2">
              <LockKeyhole className="size-3.5 text-brand" />
              <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                Listing owner · read only
              </p>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <Avatar
                src={user?.photoURL}
                name={user?.name}
                className="size-10"
                ring
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">{user?.name}</p>
                <p className="truncate text-[0.66rem] text-muted">{user?.email}</p>
              </div>
            </div>
            <p className="mt-3 text-[0.64rem] leading-relaxed text-muted">
              Bookings and payouts are tied to this verified account.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="relative aspect-[4/3]">
              <MediaImage
                src={form.image}
                alt="Studio preview"
                sizes="340px"
              />
              <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-white backdrop-blur">
                {form.category}
              </span>
            </div>
            <div className="p-4">
              <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                Live preview
              </p>
              <h3 className="mt-1.5 line-clamp-2 font-display text-2xl leading-tight">
                {previewTitle}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-[0.68rem] text-muted">
                <MapPin className="size-3 text-brand" />
                {form.location || "Your neighbourhood"}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                <p className="font-display text-2xl">
                  {form.hourlyRate ? formatMoney(Number(form.hourlyRate)) : "$—"}
                  <span className="ml-1 font-sans text-[0.6rem] font-bold uppercase tracking-wider text-muted">
                    / hr
                  </span>
                </p>
                <span className="text-[0.66rem] font-semibold text-muted">
                  {form.capacity || "—"} people
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface-2/50 p-4">
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-muted">
              Publishing checklist
            </p>
            <ul className="mt-3 space-y-2 text-[0.68rem] leading-relaxed text-muted">
              {[
                "Clear hero photo with good light",
                "Honest capacity and deposit",
                "At least three amenities",
                "Rules that prevent surprises",
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-3 shrink-0 text-brand" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-line pt-5 sm:flex-row sm:items-center">
        <Link href="/my-listings" className="btn btn-outline">
          Cancel
        </Link>
        <button type="submit" disabled={submitting} className="btn btn-primary">
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              {mode === "create" ? "Publishing…" : "Saving changes…"}
            </>
          ) : (
            <>
              {mode === "create" ? "Publish studio" : "Save changes"}
              <Check className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
