"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Trophy, Medal, Award, Crown } from "lucide-react";

const TABS = [
  { id: "schools", label: "SCHOOLS" },
  { id: "intermediate", label: "INTERMEDIATE" },
  { id: "undergraduate", label: "UNDERGRADUATE" },
  { id: "degree", label: "DEGREE" },
];

const LEADERBOARD_DATA: Record<string, { sno: number; student: string; school: string }[]> = {
  schools: [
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
  ],
  intermediate: [
    { sno: 1, student: "Aarav Sharma", school: "Narayana Junior College" },
    { sno: 2, student: "Diya Reddy", school: "Sri Chaitanya Jr College" },
    { sno: 3, student: "Karan Patel", school: "FIITJEE Junior College" },
    { sno: 4, student: "Shruti Iyer", school: "Delhi Public School" },
    { sno: 5, student: "Vivaan Gupta", school: "Allen Career Institute" },
    { sno: 6, student: "Anika Singh", school: "Resonance Junior College" },
    { sno: 7, student: "Arnav Nair", school: "St. Joseph's Jr College" },
    { sno: 8, student: "Myra Desai", school: "Ferguson Junior College" },
    { sno: 9, student: "Reyansh Mehta", school: "Mumbai Junior College" },
    { sno: 10, student: "Anjali Menon", school: "Christ Junior College" },
  ],
  undergraduate: [
    { sno: 1, student: "Pranav Rao", school: "St. Stephen's College" },
    { sno: 2, student: "Tanvi Kapoor", school: "Lady Shri Ram College" },
    { sno: 3, student: "Dhruv Malhotra", school: "Hindu College" },
    { sno: 4, student: "Riya Varma", school: "Miranda House" },
    { sno: 5, student: "Siddharth Menon", school: "Hansraj College" },
    { sno: 6, student: "Ishani Kulkarni", school: "Fergusson College" },
    { sno: 7, student: "Kabir Saxena", school: "Ramjas College" },
    { sno: 8, student: "Anushka Bhansali", school: "Sophia College" },
  ],
  degree: [
    { sno: 1, student: "Arjun Bhatt", school: "Indian Institute of Technology" },
    { sno: 2, student: "Meera Iyer", school: "St. Xavier's College" },
    { sno: 3, student: "Rohan Shah", school: "Christ University" },
    { sno: 4, student: "Aishwarya Raj", school: "Mount Carmel College" },
    { sno: 5, student: "Devansh Verma", school: "BITS Pilani" },
    { sno: 6, student: "Kavya Menon", school: "Loyola College" },
  ],
};

function getRowStyle(sno: number): string {
  if (sno === 1) return "bg-gold-500/10";
  if (sno === 2) return "bg-gray-100/70";
  if (sno === 3) return "bg-gold-500/5";
  return "bg-white";
}

function getRankBadge(sno: number) {
  if (sno === 1) {
    return (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold-500 text-navy-900 font-extrabold text-sm shadow-md shadow-gold-500/25 ring-4 ring-white">
        <Crown size={15} aria-hidden="true" />
      </span>
    );
  }
  if (sno === 2) {
    return (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/85 text-navy-900 font-extrabold text-sm shadow-md ring-4 ring-white">
        <Medal size={16} aria-hidden="true" />
      </span>
    );
  }
  if (sno === 3) {
    return (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/60 text-navy-900 font-extrabold text-sm shadow-md ring-4 ring-white">
        <Medal size={16} aria-hidden="true" />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 text-navy-900 font-bold text-sm border border-gray-200">
      {sno}
    </span>
  );
}

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = React.useState<string>("schools");
  const data = LEADERBOARD_DATA[activeTab] ?? [];
  const topThree = data.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(245,158,11,0.12),transparent_55%),radial-gradient(circle_at_0%_100%,rgba(245,158,11,0.08),transparent_50%)]" />
        <div className="absolute -right-24 top-10 bottom-10 w-1/3 hidden lg:block">
          <div className="absolute inset-0 translate-x-10 -skew-x-12 bg-gradient-to-l from-gold-500/15 via-gold-500/5 to-transparent" />
          <svg
            className="absolute inset-0 h-full w-full translate-x-4"
            viewBox="0 0 400 600"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M120 0 L400 0 L400 600 L60 600 C110 470, 170 340, 110 210 C75 130, 110 60, 120 0 Z"
              fill="url(#goldSweep)"
            />
            <defs>
              <linearGradient id="goldSweep" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 py-16 sm:py-20 lg:py-24">
            <div className="lg:col-span-7">
              <h1 className="font-sans font-extrabold tracking-tight leading-[0.95]">
                <span className="block text-4xl sm:text-5xl lg:text-6xl text-white">
                  TOP
                </span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl text-gold-500">
                  PERFORMERS
                </span>
                <span className="block mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95">
                  DLS NEXT GEN
                </span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95">
                  LEADERBOARD
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
                Recognizing the most consistent and outstanding participants
                across categories. Every entry represents dedication, effort and
                achievement in competitive activities.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                >
                  NOMINATE STUDENTS
                </Link>
                <Link
                  href="/events"
                  className="inline-flex items-center justify-center rounded-md border-2 border-gold-500 bg-transparent px-6 py-3 text-sm font-bold tracking-wide text-gold-500 transition hover:bg-gold-500 hover:text-navy-900 active:scale-[0.98]"
                >
                  EXPLORE EVENTS
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-gold-500/20 via-gold-500/5 to-transparent blur-2xl" />
                <Image
                  src="/images/achievement-placeholder.svg"
                  alt="Trophy representing top performers and student excellence"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  priority
                  className="object-contain drop-shadow-[0_25px_50px_rgba(245,158,11,0.25)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white text-navy-900">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12 sm:mb-14">
            <span className="inline-block text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-gold-600 mb-3">
              TOP PERFORMERS
            </span>
            <h2 className="inline-flex flex-col items-center text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-wide text-navy-900">
              Celebrating Excellence
              <span className="mt-3 h-1 w-16 rounded-full bg-gold-500" aria-hidden="true" />
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
            {[topThree[1], topThree[0], topThree[2]].map((entry, idx) => {
              const actualRank = entry?.sno ?? 0;
              if (!entry) return <div key={idx} className="hidden" />;
              const heights =
                actualRank === 1
                  ? "h-40 sm:h-48"
                  : actualRank === 2
                  ? "h-32 sm:h-40"
                  : "h-28 sm:h-36";
              const podiumColor =
                actualRank === 1
                  ? "bg-gold-500"
                  : actualRank === 2
                  ? "bg-gray-300"
                  : "bg-gold-300";
              return (
                <div
                  key={entry.sno}
                  className={`flex flex-col items-center justify-end ${
                    actualRank === 1 ? "sm:-mt-4" : ""
                  }`}
                >
                  <div className="mb-4 relative">
                    <div className="absolute -inset-3 rounded-full bg-gold-500/10 blur-xl" aria-hidden="true" />
                    <div
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full ${
                        actualRank === 1
                          ? "bg-gold-500 text-navy-900"
                          : actualRank === 2
                          ? "bg-gray-300 text-navy-900"
                          : "bg-gold-300 text-navy-900"
                      } font-extrabold text-xl sm:text-2xl flex items-center justify-center shadow-xl ring-4 ring-white`}
                    >
                      {actualRank === 1 ? (
                        <Crown size={26} />
                      ) : (
                        <Trophy size={26} />
                      )}
                    </div>
                  </div>
                  <div className="text-center mb-3 px-3">
                    <div className="font-display font-extrabold text-navy-900 text-base sm:text-lg leading-tight">
                      {entry.student}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1 max-w-[200px] truncate">
                      {entry.school}
                    </div>
                  </div>
                  <div
                    className={`w-full rounded-t-2xl ${podiumColor} ${heights} flex items-start justify-center pt-4 shadow-inner`}
                  >
                    <span className="font-display font-black text-2xl sm:text-3xl text-white/95">
                      {actualRank}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-3">
              Browse by Category
            </h2>
            <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto">
              Select a category to view the top-ranked students.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
            {TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={isActive}
                  className={`px-5 sm:px-7 py-2.5 sm:py-3 rounded-full font-bold text-xs sm:text-sm tracking-wide transition-all duration-200 ${
                    isActive
                      ? "bg-gold-500 text-navy-900 shadow-md shadow-gold-500/25"
                      : "bg-white text-navy-900 border border-gray-200 hover:border-gold-300 hover:text-gold-600 hover:bg-gold-50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-md bg-white">
            <div className="overflow-x-auto">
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
                  {data.map((row) => (
                    <tr
                      key={row.sno}
                      className={`border-b border-gray-100 last:border-0 transition-colors ${getRowStyle(
                        row.sno
                      )} hover:bg-gold-50/50`}
                    >
                      <td className="px-5 sm:px-8 py-4 sm:py-5 align-middle">
                        <div className="flex items-center gap-3">
                          {getRankBadge(row.sno)}
                        </div>
                      </td>
                      <td className="px-5 sm:px-8 py-4 sm:py-5 align-middle">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-extrabold text-xs sm:text-sm border ${
                              row.sno <= 3
                                ? "bg-gold-50 text-navy-900 border-gold-200 shadow-sm"
                                : "bg-gray-50 text-navy-900 border-gray-100"
                            }`}
                          >
                            {row.student
                              .split(" ")
                              .map((n) => n[0])
                              .slice(0, 2)
                              .join("")}
                          </div>
                          <div className="min-w-0">
                            <span className="font-bold text-navy-900 text-sm sm:text-base block leading-tight">
                              {row.student}
                            </span>
                            {row.sno <= 3 && (
                              <span className="inline-flex items-center gap-1 mt-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-gold-600">
                                <Award size={11} aria-hidden="true" />
                                Top Performer
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 sm:px-8 py-4 sm:py-5 align-middle">
                        <span className="font-medium text-navy-900 text-sm sm:text-base">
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
      </section>

      <section className="bg-gray-50 pb-16 sm:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-navy-900 px-8 py-12 sm:px-12 sm:py-14 text-white shadow-xl">
            <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  <span className="block text-gold-500">
                    WANT YOUR STUDENTS
                  </span>
                  <span className="block text-white">FEATURED HERE?</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed">
                  Partner with DLS NEXT GEN to conduct competitions and
                  activities at your institution and give your students a
                  chance to be recognised on the leaderboard.
                </p>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md bg-gold-500 px-7 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                  >
                    GET IN TOUCH
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-4 relative hidden sm:block">
                <div className="relative h-44 w-full opacity-90">
                  <Image
                    src="/images/hero-placeholder.svg"
                    alt="Trophy representing achievement and excellence"
                    fill
                    sizes="(max-width: 1024px) 300px, 360px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
