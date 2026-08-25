import { Trophy, Medal } from "lucide-react";

const tabs = [
  { id: "schools", label: "SCHOOLS" },
  { id: "intermediate", label: "INTERMEDIATE" },
  { id: "undergraduate", label: "UNDERGRADUATE" },
  { id: "degree", label: "DEGREE" },
];

const activeTab = "schools";

const leaderboardData = [
  { sno: 1, student: "Rahul Kumar", school: "ABC High School" },
  { sno: 2, student: "Priya Sharma", school: "XYZ School" },
  { sno: 3, student: "Arjun Reddy", school: "St. Mary's School" },
  { sno: 4, student: "Ananya Patel", school: "Delhi Public School" },
  { sno: 5, student: "Sai Kumar", school: "Narayana School" },
  { sno: 6, student: "Ishita Verma", school: "Sri Chaitanya School" },
  { sno: 7, student: "Vikram Singh", school: "DAV Public School" },
  { sno: 8, student: "Neha Gupta", school: "Bharatiya Vidya Bhavan" },
  { sno: 9, student: "Karthik Nair", school: "Amrita Vidyalayam" },
  { sno: 10, student: "Sneha Iyer", school: "Padma Seshadri School" },
  { sno: 11, student: "Rohit Mehta", school: "St. Xavier's School" },
  { sno: 12, student: "Pooja Desai", school: "Ferguson High School" },
  { sno: 13, student: "Aditya Rao", school: "Bishop Cotton School" },
  { sno: 14, student: "Divya Menon", school: "Holy Family Convent" },
  { sno: 15, student: "Manoj Chaudhary", school: "Kendriya Vidyalaya" },
];

function getRowStyle(sno: number): string {
  if (sno === 1) return "bg-gold-500/10";
  if (sno === 2) return "bg-gray-200/40";
  if (sno === 3) return "bg-amber-200/30";
  return "bg-white";
}

function getRankBadge(sno: number) {
  if (sno === 1) {
    return (
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gold-500 text-white font-extrabold text-sm shadow-sm">
        <Trophy size={16} className="text-navy-900" aria-hidden="true" />
      </span>
    );
  }
  if (sno === 2) {
    return (
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gray-400 text-white font-extrabold text-sm shadow-sm">
        <Medal size={16} aria-hidden="true" />
      </span>
    );
  }
  if (sno === 3) {
    return (
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-amber-600 text-white font-extrabold text-sm shadow-sm">
        <Medal size={16} aria-hidden="true" />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 text-navy-800 font-bold text-sm">
      {sno}
    </span>
  );
}

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-white py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-navy-900 font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wider mb-4">
            LEADERBOARD
          </h1>
          <div className="mx-auto w-24 h-0.5 bg-gold-500 rounded-full" />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                disabled
                className={`px-5 sm:px-7 py-2.5 sm:py-3 rounded-full font-bold text-xs sm:text-sm tracking-wide transition-all ${
                  isActive
                    ? "bg-gold-500 text-navy-900 shadow-md shadow-gold-500/25"
                    : "bg-gray-100 text-navy-800 hover:bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-[0_10px_30px_-15px_rgba(10,26,47,0.2)]">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-navy-900 text-white">
                <th
                  scope="col"
                  className="w-[15%] font-bold uppercase tracking-wider text-xs px-5 sm:px-8 py-4 sm:py-5 text-left"
                >
                  S.No
                </th>
                <th
                  scope="col"
                  className="w-[35%] font-bold uppercase tracking-wider text-xs px-5 sm:px-8 py-4 sm:py-5 text-left"
                >
                  Student
                </th>
                <th
                  scope="col"
                  className="w-[50%] font-bold uppercase tracking-wider text-xs px-5 sm:px-8 py-4 sm:py-5 text-left"
                >
                  School / College
                </th>
              </tr>
            </thead>
            <tbody>
              {leaderboardData.map((row) => (
                <tr
                  key={row.sno}
                  className={`border-b border-gray-100 last:border-0 transition-colors ${getRowStyle(row.sno)} hover:bg-gold-50/40`}
                >
                  <td className="px-5 sm:px-8 py-4 sm:py-5 align-middle">
                    <div className="flex items-center gap-3">
                      {getRankBadge(row.sno)}
                      <span className="font-semibold text-navy-800 text-sm sm:text-base hidden sm:inline">
                        {row.sno.toString().padStart(2, "0")}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 sm:px-8 py-4 sm:py-5 align-middle">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-xs sm:text-sm border ${
                          row.sno <= 3
                            ? "bg-white text-navy-900 border-gold-200 shadow-sm"
                            : "bg-gray-50 text-navy-800 border-gray-100"
                        }`}
                      >
                        {row.student
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <span className="font-bold text-navy-900 text-sm sm:text-base">
                        {row.student}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 sm:px-8 py-4 sm:py-5 align-middle">
                    <span className="font-medium text-navy-800 text-sm sm:text-base">
                      {row.school}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
