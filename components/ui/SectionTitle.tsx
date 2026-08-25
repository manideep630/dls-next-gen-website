import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
  titleClassName?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  titleClassName,
}: SectionTitleProps) {
  const alignments: Record<NonNullable<SectionTitleProps["align"]>, string> = {
    left: "text-left mr-0",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <div className={cn("section-title", alignments[align], className)}>
      {eyebrow && (
        <span className="section-title__eyebrow">{eyebrow}</span>
      )}
      <h2 className={cn("section-title__heading", titleClassName)}>{title}</h2>
      {description && (
        <p className={cn("section-title__description", align === "left" && "ml-0 mr-auto", align === "right" && "mr-0 ml-auto")}>
          {description}
        </p>
      )}
    </div>
  );
}
