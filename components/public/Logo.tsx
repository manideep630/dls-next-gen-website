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
  priority?: boolean;
}

export function Logo({
  href = "/",
  size = "md",
  showText = true,
  inverse = false,
  className,
  priority = false,
}: LogoProps) {
  const sizes: Record<
    NonNullable<LogoProps["size"]>,
    { width: string; text: string; sub: string }
  > = {
    sm: {
      width: "w-[92px] sm:w-[98px] md:w-[104px]",
      text: "text-base",
      sub: "text-[10px]",
    },
    md: {
      width: "w-[100px] sm:w-[115px] md:w-[128px] lg:w-[136px]",
      text: "text-xl",
      sub: "text-xs",
    },
    lg: {
      width: "w-[115px] sm:w-[130px] md:w-[148px] lg:w-[160px]",
      text: "text-2xl",
      sub: "text-sm",
    },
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
      <div className={cn("relative flex-shrink-0", sizes[size].width)}>
        <Image
          src="/logo.png"
          alt="DLS Next Gen"
          width={280}
          height={80}
          sizes={"(max-width: 768px) 100px, (max-width: 1024px) 120px, 140px"}
          className="w-full h-auto object-contain"
          priority={priority}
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
