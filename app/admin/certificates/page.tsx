import { Award } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";

export default function AdminCertificatesPage() {
  return (
    <AdminSectionPage
      config={{
        title: "Certificates",
        breadcrumb: "Certificates",
        description: "Manage Participation, Winner and Appreciation certificates issued to students and institutions.",
        icon: Award,
        href: "/admin/certificates",
        accent: "gold",
      }}
    />
  );
}
