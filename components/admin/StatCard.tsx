import * as React from "react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  accent?: "navy" | "gold" | "success" | "warning" | "error";
  trend?: string;
  description?: string;
  href?: string;
  className?: string;
}

const accentClasses: Record<NonNullable<StatCardProps["accent"]>, {
  bg: string;
  icon: string;
  ring: string;
}> = {
  navy: {
    bg: "bg-navy-50",
    icon: "text-navy-700",
    ring: "hover:ring-navy-200",
  },
  gold: {
    bg: "bg-gold-50",
    icon: "text-gold-600",
    ring: "hover:ring-gold-200",
  },
  success: {
    bg: "bg-success-50",
    icon: "text-success-700",
    ring: "hover:ring-success-200",
  },
  warning: {
    bg: "bg-warning-50",
    icon: "text-warning-700",
    ring: "hover:ring-warning-200",
  },
  error: {
    bg: "bg-error-50",
    icon: "text-error-700",
    ring: "hover:ring-error-200",
  },
};

export function StatCard({
  title,
  value,
  icon: Icon,
  accent = "navy",
  trend,
  description,
  href,
  className,
}: StatCardProps) {
  const acc = accentClasses[accent];

  const body = (
    <div
      className={cn(
        "relative rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:ring-2",
        acc.ring,
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1 pr-4">
          <p className="text-sm font-medium text-gray-500 truncate">{title}</p>
          <p className="mt-2 text-3xl font-extrabold text-navy-900 tracking-tight leading-none tabular-nums">
            {value.toLocaleString("en-IN")}
          </p>
          {description && (
            <p className="mt-2 text-xs text-gray-500 line-clamp-2">
              {description}
            </p>
          )}
          {trend && (
            <p className="mt-3 text-xs font-semibold text-success-700">
              {trend}
            </p>
          )}
        </div>
        <div
          className={cn(
            "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg",
            acc.bg
          )}
        >
          <Icon className={cn("h-6 w-6", acc.icon)} aria-hidden="true" />
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 rounded-xl"
        aria-label={`${title}: ${value.toLocaleString("en-IN")}`}
      >
        {body}
      </a>
    );
  }

  return body;
}
