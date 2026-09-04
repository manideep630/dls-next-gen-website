import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Trophy,
  Sparkles,
  Pencil,
  MessageSquare,
  Brain,
  FileText,
  Mic,
  Star,
  CheckCircle2,
} from "lucide-react";

import { getPublicEventCategories } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Events | Competitions & Activities",
  description:
    "Explore competitions and activities conducted by DLS Next Gen for students across schools and colleges.",
  alternates: {
    canonical: "/events",
  },
  openGraph: {
    title: "Events | DLS Next Gen",
    description:
      "Explore competitions and activities conducted by DLS Next Gen for students across schools and colleges.",
    url: "https://dlsnextgen.com/events",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "DLS Next Gen Events",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Events | DLS Next Gen",
    description:
      "Explore competitions and activities conducted by DLS Next Gen for students across schools and colleges.",
    images: ["/logo.png"],
  },
};

const getCategoryIcon = (title: string) => {
  const lower = (title || "").toLowerCase();
  if (lower.includes("drawing") || lower.includes("art")) return Pencil;
  if (lower.includes("debate")) return MessageSquare;
  if (lower.includes("quiz") || lower.includes("knowledge")) return Brain;
  if (lower.includes("essay") || lower.includes("writing")) return FileText;
  if (lower.includes("elocution") || lower.includes("speak")) return Mic;
  if (lower.includes("sport") || lower.includes("athletic")) return Trophy;
  if (lower.includes("cultur") || lower.includes("music") || lower.includes("dance")) return Sparkles;
  return Star;
};

export const revalidate = 60;

export default async function EventsPage() {
  const categories = await getPublicEventCategories();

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
                  OUR
                </span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl text-gold-500">
                  EVENTS
                </span>
                <span className="block mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95">
                  COMPETITIONS &amp;
                </span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95">
                  ACTIVITIES
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
                Creating opportunities for students to participate, perform and
                grow through engaging competitions and activities.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                >
                  ENQUIRE NOW
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-md border-2 border-gold-500 bg-transparent px-6 py-3 text-sm font-bold tracking-wide text-gold-500 transition hover:bg-gold-500 hover:text-navy-900 active:scale-[0.98]"
                >
                  ABOUT US
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
                <div className="absolute -inset-12 bg-[radial-gradient(ellipse_at_50%_45%,rgba(245,158,11,0.28),rgba(245,158,11,0.09)_45%,transparent_72%)] blur-3xl pointer-events-none" aria-hidden="true" />
                <div className="absolute -inset-6 bg-[radial-gradient(circle_at_55%_38%,rgba(245,158,11,0.22),rgba(245,158,11,0.06)_55%,transparent_75%)] blur-2xl pointer-events-none" aria-hidden="true" />
                <div className="relative w-full aspect-[3/4] [mask-image:radial-gradient(ellipse_92%_86%_at_55%_50%,rgba(0,0,0,1)_52%,rgba(0,0,0,0.9)_70%,rgba(0,0,0,0.5)_86%,transparent_97%)] [-webkit-mask-image:radial-gradient(ellipse_92%_86%_at_55%_50%,rgba(0,0,0,1)_52%,rgba(0,0,0,0.9)_70%,rgba(0,0,0,0.5)_86%,transparent_97%)]">
                  <Image
                    src="/images/event.png"
                    alt="Students participating in DLS NEXT GEN competitions and activities"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    priority
                    className="object-contain drop-shadow-[0_35px_70px_rgba(245,158,11,0.30)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white text-navy-900">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12 sm:mb-14">
            <span className="inline-block text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-gold-600 mb-3">
              OUR EVENTS
            </span>
            <h2 className="inline-flex flex-col items-center text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-wide text-navy-900">
              Opportunities for Every Student
              <span className="mt-3 h-1 w-16 rounded-full bg-gold-500" aria-hidden="true" />
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="space-y-4">
                <p className="text-body-lg text-gray-700 leading-relaxed">
                  DLS NEXT GEN provides different types of competitions and
                  activities across educational levels — from schools through
                  undergraduate colleges. Each category is designed to be
                  inclusive, engaging and meaningful for participants.
                </p>
                <p className="text-body-lg text-gray-700 leading-relaxed">
                  Whether a student prefers creativity, public speaking, knowledge, sports or
                  culture — there is something for everyone to take part, learn and be
                  recognized.
                </p>
              </div>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  "Inclusive participation formats",
                  "Balanced competition experience",
                  "Age appropriate levels",
                  "Recognition for effort",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-gold-500 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-navy-900">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative mx-auto aspect-square w-full max-w-md">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-navy-900/10 via-transparent to-gold-500/15 blur-2xl" />
                <Image
                  src="/images/event-placeholder.svg"
                  alt="Students celebrating around a competition display board"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 text-navy-900">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="inline-flex flex-col items-center text-2xl sm:text-3xl font-extrabold tracking-wide text-navy-900">
              EVENT CATEGORIES
              <span className="mt-2 h-1 w-16 rounded-full bg-gold-500" aria-hidden="true" />
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {categories.map((event) => {
              const Icon = getCategoryIcon(event.title);
              return (
                <div
                  key={event.id}
                  className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-50 text-gold-600 mb-4 transition group-hover:bg-gold-500 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-lg text-navy-900 mb-2 leading-snug">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              );
            })}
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
                    INTERESTED IN CONDUCTING
                  </span>
                  <span className="block text-white">COMPETITIONS AT YOUR INSTITUTION?</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed">
                  Schools and colleges can connect with DLS NEXT GEN to explore
                  suitable competitions and activities for their students.
                </p>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md bg-gold-500 px-7 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                  >
                    ENQUIRE NOW
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-4 relative hidden sm:block">
                <div className="relative h-44 w-full opacity-90">
                  <Image
                    src="/images/achievement-placeholder.svg"
                    alt="Trophy representing competition achievements"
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
