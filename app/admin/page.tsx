"use client";

import { useEffect, useState, useTransition } from "react";
import type { User } from "@supabase/supabase-js";
import { Logo } from "@/components/public/Logo";
import { Spinner } from "@/components/ui/Loading";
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
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { logout } from "@/app/admin/actions";

const sidebarItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true, action: false },
  { label: "Event Categories", icon: Layers, active: false, action: false },
  { label: "Leaderboard", icon: Trophy, active: false, action: false },
  { label: "Gallery", icon: Images, active: false, action: false },
  { label: "Certificates", icon: Award, active: false, action: false },
  { label: "Enquiries", icon: Mail, active: false, action: false },
  { label: "Website Content", icon: FileText, active: false, action: false },
  { label: "Settings", icon: Settings, active: false, action: false },
  { label: "Logout", icon: LogOut, active: false, action: true },
];

const stats = [
  { label: "Event Categories", value: "8" },
  { label: "Leaderboard Entries", value: "48" },
  { label: "Gallery Items", value: "36" },
  { label: "New Enquiries", value: "12" },
];

const enquiries = [
  {
    school: "ABC High School",
    contact: "Ravi Kumar",
    phone: "9123456780",
    status: "New",
    date: "23 Aug 2025",
  },
  {
    school: "XYZ Junior College",
    contact: "Anita Sharma",
    phone: "9876543210",
    status: "Contacted",
    date: "22 Aug 2025",
  },
  {
    school: "St. Mary's School",
    contact: "Peter John",
    phone: "9000000000",
    status: "New",
    date: "22 Aug 2025",
  },
  {
    school: "DEF College",
    contact: "Suresh Reddy",
    phone: "9988776655",
    status: "Closed",
    date: "21 Aug 2025",
  },
];

const quickActions = [
  "Add Event Category",
  "Add Leaderboard Entry",
  "Upload Photo / Video",
  "Upload Certificate",
  "View All Enquiries",
];

function statusBadgeClasses(status: string) {
  switch (status) {
    case "New":
      return "bg-error-100 text-error-700";
    case "Contacted":
      return "bg-success-100 text-success-700";
    case "Closed":
      return "bg-gray-100 text-gray-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

function getInitials(email: string | undefined | null): string {
  if (!email) return "A";
  const local = email.split("@")[0] || "";
  if (!local) return email.charAt(0).toUpperCase();
  const parts = local.split(/[._-]/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }
  if (local.length >= 2) {
    return (local.charAt(0) + local.charAt(local.length - 1)).toUpperCase();
  }
  return local.charAt(0).toUpperCase();
}

export default function AdminDashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [isLoggingOut, startLogout] = useTransition();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = createClient();
        const { data } = await supabase.auth.getUser();
        if (!cancelled) {
          setUser(data.user);
        }
      } catch {
      } finally {
        if (!cancelled) setLoadingUser(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const displayEmail = user?.email || "Admin";
  const initials = getInitials(user?.email);

  function handleLogout() {
    startLogout(async () => {
      await logout();
    });
  }

  return (
    <div className="flex min-h-full w-full bg-gray-50 font-sans text-navy-800 antialiased">
      <aside className="hidden w-60 flex-shrink-0 flex-col bg-navy-900 text-white lg:flex">
        <div className="flex h-16 items-center border-b border-navy-800 px-5">
          <Logo href="/admin" size="sm" inverse={true} />
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            if (item.action) {
              return (
                <button
                  key={item.label}
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors disabled:opacity-60 ${
                    item.active
                      ? "bg-gold-500/10 text-gold-500"
                      : "text-gray-300 hover:bg-navy-800 hover:text-white"
                  }`}
                >
                  {isLoggingOut ? (
                    <Spinner size="sm" className="h-5 w-5 flex-shrink-0" />
                  ) : (
                    <Icon className="h-5 w-5 flex-shrink-0" />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            }
            return (
              <a
                key={item.label}
                href="#"
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  item.active
                    ? "bg-gold-500/10 text-gold-500"
                    : "text-gray-300 hover:bg-navy-800 hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
          <h1 className="text-xs font-bold uppercase tracking-widest text-gold-500">
            DASHBOARD
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-navy-800">
              Welcome, {loadingUser ? "..." : displayEmail}
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">
              {loadingUser ? <Spinner size="sm" /> : initials}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
              >
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="mt-2 text-3xl font-extrabold text-navy-900">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-white shadow-sm lg:col-span-2">
              <div className="border-b border-gray-200 px-6 py-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900">
                  Recent Enquiries
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-navy-900 text-white">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        School / College
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Contact Person
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Phone
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {enquiries.map((enq, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-navy-900">
                          {enq.school}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {enq.contact}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {enq.phone}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadgeClasses(
                              enq.status
                            )}`}
                          >
                            {enq.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-700">{enq.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-navy-900">
                Quick Actions
              </h2>
              <div className="space-y-3">
                {quickActions.map((action) => (
                  <button
                    key={action}
                    className="w-full rounded-md bg-navy-900 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy-800"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
