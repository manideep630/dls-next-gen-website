import { Images } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import { AdminGalleryClient } from "./GalleryClient";

export default function AdminGalleryPage() {
  return (
    <AdminSectionPage
      config={{
        title: "Gallery",
        breadcrumb: "Gallery",
        description:
          "Upload and manage event photos and videos showcasing DLS Next Gen competitions and activities.",
        icon: Images,
        href: "/admin/gallery",
        accent: "navy",
      }}
    >
      <AdminGalleryClient />
    </AdminSectionPage>
  );
}
