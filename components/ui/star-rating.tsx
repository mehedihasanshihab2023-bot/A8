import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  count,
  size = "sm",
  showValue = true,
  className,
}: {
  rating: number;
  count?: number;
  size?: "xs" | "sm" | "md";
  showValue?: boolean;
  className?: string;
}) {
  const dimensions = {
    xs: "size-3",
    sm: "size-3.5",
    md: "size-4.5",
  }[size];

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => {
          const filled = rating >= index + 0.75;
          const half = rating >= index + 0.25 && rating < index + 0.75;
          return (
            <span key={index} className="relative inline-flex">
              <Star
                className={cn(dimensions, "text-amber-500/30")}
                strokeWidth={1.8}
              />
              {(filled || half) && (
                <span
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{ width: filled ? "100%" : "50%" }}
                >
                  <Star
                    className={cn(dimensions, "fill-amber-500 text-amber-500")}
                    strokeWidth={1.2}
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs font-bold text-foreground/90">
          {rating > 0 ? rating.toFixed(1) : "New"}
        </span>
      )}
      {typeof count === "number" && (
        <span className="text-xs text-muted">({count})</span>
      )}
    </div>
  );
}
