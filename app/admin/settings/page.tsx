import { Settings } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";

export default function AdminSettingsPage() {
  return (
    <AdminSectionPage
      config={{
        title: "Settings",
        breadcrumb: "Settings",
        description: "Admin preferences, account settings, and platform-level configuration for DLS Next Gen.",
        icon: Settings,
        href: "/admin/settings",
        accent: "gray",
      }}
    />
  );
}
