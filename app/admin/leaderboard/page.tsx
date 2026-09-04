import { Trophy } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import { AdminLeaderboardClient } from "./LeaderboardClient";

export default function AdminLeaderboardPage() {
  return (
    <AdminSectionPage
      config={{
        title: "Leaderboard",
        breadcrumb: "Leaderboard",
        description:
          "Manage top-performing students across Schools, Intermediate and Undergraduate categories.",
        icon: Trophy,
        href: "/admin/leaderboard",
        accent: "gold",
      }}
    >
      <AdminLeaderboardClient />
    </AdminSectionPage>
  );
}
