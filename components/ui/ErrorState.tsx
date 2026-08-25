import * as React from "react";
import { AlertCircle, RefreshCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  error?: Error | string;
  retry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  description = "We encountered an error while processing your request. Please try again.",
  error,
  retry,
  className,
}: ErrorStateProps) {
  const errorMessage = typeof error === "string" ? error : error?.message;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-4 text-center rounded-xl border border-error-100 bg-error-50/50",
        className
      )}
      role="alert"
      aria-live="assertive"
    >
      <div className="mb-5 p-4 rounded-full bg-error-100 text-error-600">
        <AlertCircle size={32} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-display font-bold text-navy-900 mb-2">
        {title}
      </h3>
      <p className="max-w-md text-body-sm text-gray-600 mb-2">{description}</p>
      {errorMessage && (
        <p className="max-w-md text-xs font-medium text-error-600 mb-6 p-3 bg-white/60 rounded-lg border border-error-100">
          {errorMessage}
        </p>
      )}
      {!errorMessage && <div className="mb-6" />}
      {retry && (
        <Button variant="secondary" onClick={retry} size="sm">
          <RefreshCcw size={16} aria-hidden="true" />
          Try Again
        </Button>
      )}
    </div>
  );
}
