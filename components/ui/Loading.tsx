import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  fullPage?: boolean;
  className?: string;
}

export function Loading({
  size = "md",
  label = "Loading...",
  fullPage = false,
  className,
}: LoadingProps) {
  const sizes: Record<NonNullable<LoadingProps["size"]>, number> = {
    sm: 16,
    md: 24,
    lg: 40,
  };

  const content = (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        fullPage ? "min-h-[400px]" : "py-12",
        className
      )}
      role="status"
      aria-live="polite"
    >
      <Loader2
        size={sizes[size]}
        className="animate-spin text-gold-500"
        aria-hidden="true"
      />
      {label && (
        <span className="text-body-sm font-medium text-gray-600">{label}</span>
      )}
      <span className="sr-only">{label}</span>
    </div>
  );

  return content;
}

export function Spinner({
  size = "md",
  className,
}: Omit<LoadingProps, "label" | "fullPage">) {
  const sizes: Record<NonNullable<LoadingProps["size"]>, number> = {
    sm: 14,
    md: 20,
    lg: 28,
  };

  return (
    <Loader2
      size={sizes[size]}
      className={cn("animate-spin text-current", className)}
      aria-hidden="true"
    />
  );
}
