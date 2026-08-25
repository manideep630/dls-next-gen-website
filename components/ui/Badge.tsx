import * as React from "react";
import { cn } from "@/lib/utils";
import type { BadgeVariant } from "@/types";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "navy", ...props }, ref) => {
    const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
      navy: "badge-navy",
      gold: "badge-gold",
      success: "badge-success",
      warning: "badge-warning",
      error: "badge-error",
      gray: "badge-gray",
    };

    return (
      <span
        ref={ref}
        className={cn(variants[variant], className)}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";

export { Badge };
