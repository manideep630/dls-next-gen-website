import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  inverse?: boolean;
  className?: string;
}

export function Logo({
  href = "/",
  size = "md",
  showText = true,
  inverse = false,
  className,
}: LogoProps) {
  const sizes: Record<
    NonNullable<LogoProps["size"]>,
    { box: string; text: string; sub: string }
  > = {
    sm: { box: "h-9 w-9", text: "text-base", sub: "text-[10px]" },
    md: { box: "h-12 w-12", text: "text-xl", sub: "text-xs" },
    lg: { box: "h-16 w-16", text: "text-2xl", sub: "text-sm" },
  };

  const titleColor = inverse ? "text-white" : "text-navy-900";
  const titleHover = inverse
    ? "group-hover:text-gold-500"
    : "group-hover:text-gold-600";
  const accentColor = inverse ? "text-gold-500" : "text-gold-600";

  const logoContent = (
    <div
      className={cn(
        "flex items-center gap-3 group select-none",
        className
      )}
    >
      <div className={cn("relative flex-shrink-0", sizes[size].box)}>
        <Image
          src="/logo.jpeg"
          alt="DLS Next Gen"
          fill
          sizes={"(max-width: 768px) 36px, 48px"}
          className="rounded-lg object-contain"
          priority
        />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-extrabold tracking-tight transition-colors duration-200",
              titleColor,
              titleHover,
              sizes[size].text
            )}
          >
            DLS
          </span>
          <span
            className={cn(
              "font-display font-bold tracking-[0.18em] mt-0.5",
              accentColor,
              sizes[size].sub
            )}
          >
            NEXT GEN
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="inline-flex items-center shrink-0"
        aria-label="DLS Next Gen — Go to home page"
      >
        {logoContent}
      </Link>
    );
  }

  return <div className="inline-flex items-center">{logoContent}</div>;
}
