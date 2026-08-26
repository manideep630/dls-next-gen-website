"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAV_LINKS: { href: string; label: string; end?: boolean }[] = [
  { href: "/", label: "Home", end: true },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/gallery", label: "Gallery" },
  { href: "/certificates", label: "Certificates" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string, end = false): boolean {
  if (end) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMobileMenuOpen(false);
    setIsClosing(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleToggle = () => {
    if (mobileMenuOpen) {
      closeMobileMenu();
    } else {
      setIsClosing(false);
      setMobileMenuOpen(true);
    }
  };

  const closeMobileMenu = () => {
    setIsClosing(true);
    window.setTimeout(() => {
      setMobileMenuOpen(false);
      setIsClosing(false);
    }, 280);
  };

  const showMobile = mobileMenuOpen || isClosing;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-[#CF8E27]/20 shadow-[0_10px_40px_-12px_rgba(2,17,42,0.12)]"
          : "bg-white border-gray-200/80"
      )}
      role="banner"
    >
      <div className="container mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          <Logo href="/" size="md" inverse={false} />

          <nav
            className="hidden 2xl:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href, link.end);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-4 py-2 text-[15px] font-semibold rounded-lg transition-all duration-200",
                    active
                      ? "text-[#CF8E27] bg-[#CF8E27]/10"
                      : "text-[#02112A]/90 hover:text-[#CF8E27] hover:bg-[#02112A]/5"
                  )}
                >
                  <span className="relative z-10">{link.label}</span>
                  {active && (
                    <span className="absolute left-4 right-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#CF8E27] to-[#E0A645]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <nav
            className="hidden xl:flex 2xl:hidden items-center gap-0.5"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href, link.end);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200",
                    active
                      ? "text-[#CF8E27] bg-[#CF8E27]/10"
                      : "text-[#02112A]/90 hover:text-[#CF8E27] hover:bg-[#02112A]/5"
                  )}
                >
                  <span className="relative z-10">{link.label}</span>
                  {active && (
                    <span className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#CF8E27] to-[#E0A645]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-3 pl-3">
            <Link href="/contact" className="inline-flex">
              <Button
                variant="primary"
                size="sm"
                className="!bg-[#CF8E27] hover:!bg-[#B87A1F] !text-white font-bold shadow-md shadow-[#CF8E27]/25 active:scale-[0.98] !px-5"
              >
                ENQUIRE NOW
              </Button>
            </Link>
          </div>

          <button
            type="button"
            className="xl:hidden inline-flex items-center justify-center p-2.5 rounded-xl text-[#02112A] hover:text-[#CF8E27] hover:bg-[#02112A]/5 active:bg-[#02112A]/10 transition-colors"
            onClick={handleToggle}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close main menu" : "Open main menu"}
          >
            <span className="sr-only">
              {mobileMenuOpen ? "Close main navigation" : "Open main navigation"}
            </span>
            {(mobileMenuOpen && !isClosing) ? (
              <X size={24} strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Menu size={24} strokeWidth={2.2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={cn(
          "xl:hidden overflow-hidden border-t border-gray-200/80 bg-white/98 backdrop-blur-md",
          showMobile
            ? "transition-all duration-300 ease-out"
            : "hidden"
        )}
        style={
          showMobile
            ? {
                maxHeight: isClosing ? "0px" : "720px",
                opacity: isClosing ? 0 : 1,
              }
            : undefined
        }
      >
        <div className="container mx-auto w-full max-w-7xl px-4 sm:px-6 py-5 sm:py-6">
          <nav
            className="flex flex-col gap-1 sm:gap-1.5"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href, link.end);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg font-semibold transition-all duration-200",
                    active
                      ? "bg-[#CF8E27]/15 text-[#CF8E27] border-l-4 border-[#CF8E27] pl-[13px] sm:pl-[17px]"
                      : "text-[#02112A]/92 hover:bg-[#02112A]/5 hover:text-[#CF8E27] border-l-4 border-transparent"
                  )}
                >
                  <span>{link.label}</span>
                  <ChevronRight
                    size={18}
                    className={cn(
                      "transition-all duration-200 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5",
                      active ? "text-[#CF8E27] opacity-100" : "text-[#02112A]/70"
                    )}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 pt-5 border-t border-gray-200/80">
            <Link href="/contact" onClick={closeMobileMenu} className="block">
              <Button
                variant="primary"
                size="lg"
                className="w-full !bg-[#CF8E27] hover:!bg-[#B87A1F] !text-white font-extrabold shadow-lg shadow-[#CF8E27]/25 tracking-wide"
              >
                ENQUIRE NOW
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
