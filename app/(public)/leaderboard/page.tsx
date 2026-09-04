import type { LeaderboardEntryRow } from "@/app/admin/actions";
import { getPublicLeaderboardEntries } from "@/lib/queries";
import { LeaderboardView, type LeaderboardRow } from "./LeaderboardView";

export const revalidate = 60;

function groupEntries(
  rows: LeaderboardEntryRow[]
): Record<string, LeaderboardRow[]> {
  const grouped: Record<string, LeaderboardRow[]> = {
    schools: [],
    intermediate: [],
    undergraduate: [],
  };

  for (const cat of Object.keys(grouped)) {
    const catRows = rows.filter((r) => r.category === cat);
    catRows.sort(
      (a, b) =>
        (a.position ?? Number.MAX_SAFE_INTEGER) -
        (b.position ?? Number.MAX_SAFE_INTEGER)
    );
    let snoCounter = 0;
    for (const r of catRows) {
      snoCounter += 1;
      grouped[cat].push({
        sno: r.position ?? snoCounter,
        student: r.student_name ?? "—",
        school: r.institution_name ?? "—",
      });
    }
  }

  return grouped;
}

export default async function LeaderboardPage() {
  const data = await getPublicLeaderboardEntries();
  const dataMap =
    data && data.length > 0
      ? groupEntries(data)
      : {
          schools: [],
          intermediate: [],
          undergraduate: [],
        };

  return <LeaderboardView dataMap={dataMap} />;
}
