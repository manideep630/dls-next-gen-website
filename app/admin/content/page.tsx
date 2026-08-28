import { FileText } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";

export default function AdminContentPage() {
  return (
    <AdminSectionPage
      config={{
        title: "Website Content",
        breadcrumb: "Website Content",
        description: "Edit public-facing content including hero copy, sections and other marketing messaging on the DLS Next Gen website.",
        icon: FileText,
        href: "/admin/content",
        accent: "navy",
      }}
    />
  );
}
