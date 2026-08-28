"use client";

import { useCallback, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Loading";
import { logout } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

const sectionTitles: Record<string, string> = {
  "/admin": "Dashboard Overview",
  "/admin/events": "Event Categories",
  "/admin/leaderboard": "Leaderboard",
  "/admin/gallery": "Gallery",
  "/admin/certificates": "Certificates",
  "/admin/enquiries": "Enquiries",
  "/admin/content": "Website Content",
  "/admin/settings": "Settings",
};

function getCurrentSection(pathname: string | null): string {
  if (!pathname) return "Dashboard Overview";
  if (sectionTitles[pathname]) return sectionTitles[pathname];
  for (const key of Object.keys(sectionTitles)) {
    if (pathname.startsWith(key + "/")) return sectionTitles[key];
  }
  return "Admin Dashboard";
}

interface TopBarProps {
  onMenuOpen: () => void;
  userEmail?: string | null;
}

export function TopBar({ onMenuOpen, userEmail }: TopBarProps) {
  const pathname = usePathname();
  const [isLoggingOut, startLogout] = useTransition();

  const section = useMemo(() => getCurrentSection(pathname), [pathname]);

  const handleLogout = useCallback(() => {
    startLogout(async () => {
      await logout();
    });
  }, [startLogout]);

  const initials = useMemo(() => {
    if (!userEmail) return "A";
    const local = userEmail.split("@")[0] || "";
    if (!local) return userEmail.charAt(0).toUpperCase();
    const parts = local.split(/[._-]/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    }
    if (local.length >= 2) {
      return (local.charAt(0) + local.charAt(local.length - 1)).toUpperCase();
    }
    return local.charAt(0).toUpperCase();
  }, [userEmail]);

  return (
    <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuOpen}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 hover:text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-500 leading-none">
            Admin Dashboard
          </span>
          <span className="text-sm font-semibold text-navy-900 mt-1 leading-none">
            {section}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-navy-900 leading-tight">
              {userEmail || "Admin"}
            </p>
            <p className="text-xs text-gray-500 leading-tight">Signed in</p>
          </div>
          <div
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white overflow-hidden flex-shrink-0"
            )}
            aria-hidden="true"
          >
            {userEmail ? (
              initials
            ) : (
              <User className="h-4 w-4" />
            )}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="hidden md:inline-flex"
          >
            {isLoggingOut ? (
              <Spinner size="sm" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}
            <span>{isLoggingOut ? "Signing out..." : "Logout"}</span>
          </Button>
        </div>
        <div className="sm:hidden flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white overflow-hidden flex-shrink-0"
            aria-hidden="true"
          >
            {userEmail ? initials : <User className="h-4 w-4" />}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            disabled={isLoggingOut}
            aria-label="Logout"
          >
            {isLoggingOut ? (
              <Spinner size="sm" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
