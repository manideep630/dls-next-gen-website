"use client";

import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  children: ReactNode;
  userEmail?: string | null;
  className?: string;
}

export function AdminShell({ children, userEmail, className }: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSidebarOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen w-full bg-gray-50 font-sans text-navy-800 antialiased">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <TopBar
          onMenuOpen={() => setSidebarOpen(true)}
          userEmail={userEmail}
        />
        <main
          className={cn(
            "flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8",
            className
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
