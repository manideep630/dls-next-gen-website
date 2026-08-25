import * as React from "react";
import { Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: "primary" | "secondary" | "outline";
  };
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-4 text-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50/50",
        className
      )}
      role="status"
    >
      <div className="mb-5 p-4 rounded-full bg-navy-50 text-navy-700">
        {icon || <Package size={32} aria-hidden="true" />}
      </div>
      <h3 className="text-lg font-display font-bold text-navy-900 mb-2">
        {title}
      </h3>
      {description && (
        <p className="max-w-sm text-body-sm text-gray-600 mb-6">
          {description}
        </p>
      )}
      {action && (
        <Button
          variant={action.variant || "primary"}
          onClick={action.onClick}
          size="sm"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
