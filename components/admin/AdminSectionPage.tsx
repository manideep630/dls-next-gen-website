import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Wrench } from "lucide-react";
import { AdminShell } from "./AdminShell";
import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";

export type AdminSectionAccent =
  | "navy"
  | "gold"
  | "success"
  | "warning"
  | "error"
  | "gray";

export type AdminSectionConfig = {
  title: string;
  breadcrumb: string;
  description: string;
  icon: LucideIcon;
  href: string;
  accent: AdminSectionAccent;
};

export async function AdminSectionPage({
  config,
  children,
}: {
  config: AdminSectionConfig;
  children?: ReactNode;
}) {
  let userEmail: string | null = null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    userEmail = data.user?.email ?? null;
  } catch {
    userEmail = null;
  }

  const Icon = config.icon;
  const accentClasses: Record<AdminSectionAccent, string> = {
    navy: "bg-navy-50 text-navy-700",
    gold: "bg-gold-50 text-gold-600",
    success: "bg-success-50 text-success-700",
    warning: "bg-warning-50 text-warning-700",
    error: "bg-error-50 text-error-700",
    gray: "bg-gray-100 text-gray-700",
  };

  return (
    <AdminShell userEmail={userEmail}>
      <div className="mx-auto max-w-6xl w-full">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-5">
          <Link
            href="/admin"
            className="hover:text-navy-900 hover:underline underline-offset-4"
          >
            Dashboard
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-navy-900 font-medium">
            {config.breadcrumb}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div className="flex items-start gap-4 min-w-0">
            <div
              className={cn(
                "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl",
                accentClasses[config.accent]
              )}
            >
              <Icon className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl font-display font-extrabold text-navy-900 tracking-tight">
                {config.title}
              </h1>
              <p className="mt-1 text-sm text-gray-600 max-w-2xl">
                {config.description}
              </p>
            </div>
          </div>
        </div>

        {children ?? (
          <div
            className="mt-6 flex flex-col items-center justify-center py-16 px-4 text-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50/50"
            role="status"
          >
            <div className="mb-5 p-4 rounded-full bg-navy-50 text-navy-700">
              <Wrench size={28} aria-hidden="true" />
            </div>
            <h3 className="text-lg font-display font-bold text-navy-900 mb-2">
              {config.title} management coming soon
            </h3>
            <p className="max-w-sm text-sm text-gray-600 mb-6">
              Full create, edit and delete capabilities will be available in a
              subsequent step. For now the navigation shell is wired up and
              this section is protected.
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-200 bg-navy-800 text-white hover:bg-navy-700 shadow-sm hover:shadow active:scale-[0.98]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Dashboard</span>
            </Link>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
