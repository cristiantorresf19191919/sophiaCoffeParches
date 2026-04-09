"use client";

import React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
  showCount?: boolean;
}

export default function ProductRating({
  rating,
  reviewCount,
  size = "sm",
  showCount = true,
}: Props) {
  const iconSize = size === "sm" ? "w-3 h-3" : "w-4 h-4";
  const textSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < Math.floor(rating);
          const half = !filled && i < rating;

          return (
            <Star
              key={i}
              className={cn(
                iconSize,
                filled
                  ? "fill-amber-400 text-amber-400"
                  : half
                    ? "fill-amber-400/50 text-amber-400/50"
                    : "text-white/10"
              )}
            />
          );
        })}
      </div>
      <span className={cn("font-semibold text-foreground", textSize)}>
        {rating}
      </span>
      {showCount && reviewCount !== undefined && (
        <span className={cn("text-muted-foreground", textSize)}>
          ({reviewCount})
        </span>
      )}
    </div>
  );
}
