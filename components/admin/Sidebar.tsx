"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTransition } from "react";
import {
  LayoutDashboard,
  Layers,
  Trophy,
  Images,
  Award,
  Mail,
  FileText,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { Logo } from "@/components/public/Logo";
import { Spinner } from "@/components/ui/Loading";
import { cn } from "@/lib/utils";
import { logout } from "@/app/admin/actions";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "Event Categories",
    href: "/admin/events",
    icon: Layers,
  },
  {
    label: "Leaderboard",
    href: "/admin/leaderboard",
    icon: Trophy,
  },
  {
    label: "Gallery",
    href: "/admin/gallery",
    icon: Images,
  },
  {
    label: "Certificates",
    href: "/admin/certificates",
    icon: Award,
  },
  {
    label: "Enquiries",
    href: "/admin/enquiries",
    icon: Mail,
  },
  {
    label: "Website Content",
    href: "/admin/content",
    icon: FileText,
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [isLoggingOut, startLogout] = useTransition();

  function handleLogout() {
    startLogout(async () => {
      await logout();
    });
  }

  function isActive(href: string, exact?: boolean) {
    if (exact) return pathname === href;
    return pathname === href || pathname?.startsWith(href + "/");
  }

  const sidebarContent = (
    <>
      <div className="flex h-16 items-center justify-between border-b border-navy-800 px-5">
        <Logo href="/admin" size="sm" inverse={true} />
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden rounded-md p-1.5 text-gray-300 hover:bg-navy-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-gold-500/10 text-gold-500"
                  : "text-gray-300 hover:bg-navy-800 hover:text-white"
              )}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <div className="mt-6 pt-6 border-t border-navy-800">
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors text-gray-300 hover:bg-navy-800 hover:text-white disabled:opacity-60"
          >
            {isLoggingOut ? (
              <Spinner size="sm" className="h-5 w-5 flex-shrink-0" />
            ) : (
              <LogOut className="h-5 w-5 flex-shrink-0" />
            )}
            <span>{isLoggingOut ? "Signing out..." : "Logout"}</span>
          </button>
        </div>
      </nav>
    </>
  );

  return (
    <>
      <aside className="hidden lg:flex lg:w-60 lg:flex-shrink-0 lg:flex-col bg-navy-900 text-white">
        {sidebarContent}
      </aside>

      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-opacity",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
        aria-hidden={!open}
      >
        <div
          className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm"
          onClick={onClose}
        />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 flex w-72 max-w-[80%] flex-col bg-navy-900 text-white shadow-2xl transition-transform duration-300",
            open ? "translate-x-0" : "-translate-x-full"
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation"
        >
          {sidebarContent}
        </aside>
      </div>
    </>
  );
}
