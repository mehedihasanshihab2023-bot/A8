"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, MessageSquareQuote, PenLine, Star, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth-provider";
import { Avatar } from "@/components/ui/avatar";
import { StarRating } from "@/components/ui/star-rating";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { cn, formatShortDate } from "@/lib/utils";
import type { Review } from "@/types";

export function ReviewSection({
  studioId,
  studioSlug,
  initialReviews,
  rating,
  reviewCount,
}: {
  studioId: string;
  studioSlug: string;
  initialReviews: Review[];
  rating: number;
  reviewCount: number;
}) {
  const { user } = useAuth();
  const router = useRouter();
  const [reviews, setReviews] = useState(initialReviews);
  const [open, setOpen] = useState(false);
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (comment.trim().length < 12) {
      const message = "Share at least a sentence about your shoot (12+ characters).";
      setError(message);
      toast.error(message);
      return;
    }

    setBusy(true);
    try {
      const review = await apiRequest<Review>(`/studios/${studioId}/reviews`, {
        method: "POST",
        body: JSON.stringify({ rating: stars, comment: comment.trim() }),
      });
      setReviews((current) => [review, ...current]);
      setComment("");
      setOpen(false);
      toast.success("Review published. Thanks for helping the community.");
      router.refresh();
    } catch (submitError) {
      const message = getErrorMessage(submitError);
      setError(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="reviews" className="scroll-mt-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">From the community</p>
          <h2 className="section-title mt-3 text-[2.2rem] sm:text-4xl">
            Reviews & wrap notes
          </h2>
        </div>
        {user ? (
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="btn btn-outline btn-sm"
          >
            <PenLine className="size-3.5" />
            {open ? "Close review form" : "Write a review"}
          </button>
        ) : (
          <Link
            href={`/login?next=${encodeURIComponent(studioSlug)}`}
            className="btn btn-outline btn-sm"
          >
            Sign in to review
          </Link>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <p className="font-display text-5xl leading-none">
            {rating > 0 ? rating.toFixed(1) : "—"}
          </p>
          <div>
            <StarRating rating={rating} size="md" showValue={false} />
            <p className="mt-1.5 text-xs text-muted">
              Based on {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
            </p>
          </div>
        </div>
        <div className="h-px w-full bg-line sm:mx-3 sm:h-12 sm:w-px" />
        <p className="text-xs leading-relaxed text-muted">
          Every review comes from a signed-in creator after a booking. Ratings
          feed directly into the host&apos;s profile and search ranking.
        </p>
      </div>

      {open && user && (
        <form
          onSubmit={submit}
          className="mt-4 rounded-2xl border border-brand/25 bg-brand/[0.04] p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-extrabold">How was the space?</p>
              <p className="text-[0.7rem] text-muted">
                Be specific — light, noise, load-in and host communication help
                other creators.
              </p>
            </div>
            <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setStars(value)}
                  aria-label={`${value} star${value === 1 ? "" : "s"}`}
                  aria-checked={stars === value}
                  role="radio"
                  className="p-0.5 transition hover:scale-110"
                >
                  <Star
                    className={cn(
                      "size-6",
                      value <= stars
                        ? "fill-amber-500 text-amber-500"
                        : "text-muted/40",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-red-500">
              <TriangleAlert className="size-3.5" />
              {error}
            </p>
          )}

          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="The cyc was spotless, the host had stands ready, and load-in took five minutes…"
            className="field mt-4 min-h-24"
            maxLength={600}
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[0.66rem] text-muted">{comment.length}/600</span>
            <button type="submit" disabled={busy} className="btn btn-primary btn-sm">
              {busy && <Loader2 className="size-3.5 animate-spin" />}
              {busy ? "Publishing…" : "Publish review"}
            </button>
          </div>
        </form>
      )}

      <div className="mt-4 space-y-3">
        {reviews.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line-strong bg-surface/50 px-6 py-10 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-brand/10 text-brand">
              <MessageSquareQuote className="size-5" />
            </span>
            <div>
              <p className="font-display text-2xl">No wrap notes yet.</p>
              <p className="mt-1 text-xs text-muted">
                Be the first creator to review this space.
              </p>
            </div>
            {user ? (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="btn btn-outline btn-sm"
              >
                Write the first review
              </button>
            ) : (
              <Link
                href={`/login?next=${encodeURIComponent(studioSlug)}`}
                className="btn btn-outline btn-sm"
              >
                Sign in to review
              </Link>
            )}
          </div>
        ) : (
          reviews.map((review) => (
            <article
              key={review._id}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Avatar
                    src={review.userPhoto}
                    name={review.userName}
                    className="size-10"
                  />
                  <div>
                    <p className="text-sm font-bold">{review.userName}</p>
                    <p className="text-[0.66rem] text-muted">
                      {formatShortDate(review.createdAt)}
                    </p>
                  </div>
                </div>
                <StarRating rating={review.rating} showValue={false} size="sm" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                {review.comment}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
