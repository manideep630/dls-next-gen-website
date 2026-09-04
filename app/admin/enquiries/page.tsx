import { Mail } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import { AdminEnquiriesClient } from "./EnquiriesClient";

export default function AdminEnquiriesPage() {
  return (
    <AdminSectionPage
      config={{
        title: "Enquiries",
        breadcrumb: "Enquiries",
        description:
          "Review and track enquiries submitted by schools and colleges through the public contact form.",
        icon: Mail,
        href: "/admin/enquiries",
        accent: "success",
      }}
    >
      <AdminEnquiriesClient />
    </AdminSectionPage>
  );
}
