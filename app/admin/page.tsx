import {
  Layers,
  Trophy,
  Images,
  Award,
  Mail,
  Activity,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatCard } from "@/components/admin/StatCard";
import { QuickActions } from "@/components/admin/QuickActions";
import {
  RecentEnquiries,
  type EnquiryRow,
} from "@/components/admin/RecentEnquiries";
import { createClient } from "@/lib/supabase/server";

type DashboardCounts = {
  event_categories: number;
  leaderboard_entries: number;
  gallery_items: number;
  certificates: number;
  enquiries_new: number;
  enquiries_total: number;
};

const ZERO_COUNTS: DashboardCounts = {
  event_categories: 0,
  leaderboard_entries: 0,
  gallery_items: 0,
  certificates: 0,
  enquiries_new: 0,
  enquiries_total: 0,
};

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

async function fetchCounts(supabase: SupabaseServerClient): Promise<DashboardCounts> {
  try {
    const s = supabase;
    const [
      catsRes,
      lbRes,
      galleryRes,
      certsRes,
      enquiriesAllRes,
      enquiriesNewRes,
    ] = await Promise.all([
      s.from("event_categories").select("*", { count: "exact", head: true }),
      s.from("leaderboard_entries").select("*", { count: "exact", head: true }),
      s.from("gallery_items").select("*", { count: "exact", head: true }),
      s.from("certificates").select("*", { count: "exact", head: true }),
      s.from("enquiries").select("*", { count: "exact", head: true }),
      s
        .from("enquiries")
        .select("*", { count: "exact", head: true })
        .eq("status", "new"),
    ]);

    return {
      event_categories: catsRes.count ?? 0,
      leaderboard_entries: lbRes.count ?? 0,
      gallery_items: galleryRes.count ?? 0,
      certificates: certsRes.count ?? 0,
      enquiries_new: enquiriesNewRes.count ?? 0,
      enquiries_total: enquiriesAllRes.count ?? 0,
    };
  } catch {
    return ZERO_COUNTS;
  }
}

async function fetchRecentEnquiries(
  supabase: Awaited<ReturnType<typeof createClient>>
): Promise<EnquiryRow[]> {
  try {
    const { data } = await supabase
      .from("enquiries")
      .select(
        "id, institution, contact_person, interested_competition, status, created_at"
      )
      .order("created_at", { ascending: false })
      .limit(6);

    if (!data) return [];
    return data.map((row) => ({
      id: String(row.id),
      institution: row.institution ?? "—",
      contact_person: row.contact_person ?? "—",
      interested_competition: row.interested_competition ?? null,
      status: (["new", "contacted", "closed"].includes(row.status)
        ? row.status
        : "new") as EnquiryRow["status"],
      created_at: row.created_at ?? null,
    }));
  } catch {
    return [];
  }
}

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();
  const userEmail = authData.user?.email ?? null;

  const counts = await fetchCounts(supabase);
  const enquiries = await fetchRecentEnquiries(supabase);

  const statCards = [
    {
      title: "Event Categories",
      value: counts.event_categories,
      icon: Layers,
      accent: "navy" as const,
      href: "/admin/events",
    },
    {
      title: "Leaderboard Entries",
      value: counts.leaderboard_entries,
      icon: Trophy,
      accent: "gold" as const,
      href: "/admin/leaderboard",
    },
    {
      title: "Gallery Items",
      value: counts.gallery_items,
      icon: Images,
      accent: "navy" as const,
      href: "/admin/gallery",
    },
    {
      title: "Certificates",
      value: counts.certificates,
      icon: Award,
      accent: "gold" as const,
      href: "/admin/certificates",
    },
    {
      title: "New Enquiries",
      value: counts.enquiries_new,
      icon: Mail,
      accent: "error" as const,
      href: "/admin/enquiries",
    },
  ];

  return (
    <AdminShell userEmail={userEmail}>
      <div className="mx-auto max-w-7xl w-full space-y-8">
        <section>
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
            <span className="text-navy-900 font-medium">Dashboard</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-500 leading-none">
                Overview
              </p>
              <h1 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold text-navy-900 tracking-tight">
                Welcome back{userEmail ? "," : ""}
              </h1>
              {userEmail && (
                <p className="mt-1 text-sm text-gray-600">
                  Signed in as{" "}
                  <span className="font-medium text-navy-800">{userEmail}</span>
                </p>
              )}
            </div>
          </div>
        </section>

        <section aria-label="Platform statistics">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {statCards.map((card) => (
              <StatCard
                key={card.title}
                title={card.title}
                value={card.value}
                icon={card.icon}
                accent={card.accent}
                href={card.href}
              />
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <CardTitle className="text-sm font-bold uppercase tracking-wider">
                  Recent Enquiries
                </CardTitle>
                <p className="mt-1 text-xs text-gray-500">
                  {enquiries.length > 0
                    ? `Showing the ${enquiries.length} most recent enquiry${
                        enquiries.length === 1 ? "" : "ies"
                      } from the public contact form.`
                    : "Enquiries submitted via the public contact form will appear here."}
                </p>
              </div>
              <div className="text-xs font-semibold text-gray-500 tabular-nums">
                Total: {counts.enquiries_total}
                {counts.enquiries_new > 0 && (
                  <span className="ml-2 inline-flex items-center rounded-full bg-error-50 px-2.5 py-0.5 text-error-700 uppercase tracking-wider">
                    {counts.enquiries_new} new
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <RecentEnquiries rows={enquiries} maxRows={6} />
            </CardContent>
          </Card>

          <div className="space-y-6">
            <QuickActions />

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                    <Activity className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-sm font-bold uppercase tracking-wider">
                    Activity
                  </CardTitle>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Platform operations and recent activity.
                </p>
              </CardHeader>
              <CardContent className="pt-1">
                <EmptyState
                  icon={<Activity className="h-6 w-6 text-navy-700" />}
                  title="No activity yet."
                  description="Management actions such as adds, edits and deletes will be surfaced here in a future step."
                  className="border-0 bg-transparent py-8"
                />
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
