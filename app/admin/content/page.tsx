import { FileText, BarChart3 } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import { StatisticsClient } from "./StatisticsClient";

export default function AdminContentPage() {
  return (
    <AdminSectionPage
      config={{
        title: "Website Content",
        breadcrumb: "Website Content",
        description:
          "Edit public-facing content including homepage statistics and other marketing messaging on the DLS Next Gen website.",
        icon: FileText,
        href: "/admin/content",
        accent: "navy",
      }}
    >
      <div className="space-y-8">
        {/* Section header */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-display font-bold text-navy-900">
              Website Statistics
            </h2>
            <p className="text-sm text-gray-500">
              Update the four homepage counters visible to all public visitors.
            </p>
          </div>
        </div>

        <StatisticsClient />
      </div>
    </AdminSectionPage>
  );
}
