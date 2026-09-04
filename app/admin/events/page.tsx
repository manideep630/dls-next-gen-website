import { Layers } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import { AdminEventsClient } from "./EventsClient";

export default function AdminEventsPage() {
  return (
    <AdminSectionPage
      config={{
        title: "Event Categories",
        breadcrumb: "Event Categories",
        description:
          "Define and manage the categories of student competitions and activities offered by DLS Next Gen.",
        icon: Layers,
        href: "/admin/events",
        accent: "navy",
      }}
    >
      <AdminEventsClient />
    </AdminSectionPage>
  );
}
