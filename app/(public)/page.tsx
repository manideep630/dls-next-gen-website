import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Users,
  Trophy,
  Star,
  GraduationCap,
  Pen,
  MessageSquare,
  Brain,
  FileText,
  Mic2,
  Medal,
  Languages,
  Sparkles,
  Award,
  CalendarDays,
  Handshake,
  Rocket,
  Building2,
} from "lucide-react";
import { getPublicEventCategories, getPublicWebsiteStatistics, getPublicGalleryItems } from "@/lib/queries";

const HIGHLIGHTS = [
  {
    title: "Student Activities",
    description: "Engaging competitions and meaningful activities",
    icon: Users,
  },
  {
    title: "Competitions",
    description: "Wide range of academic and co-curricular events",
    icon: Trophy,
  },
  {
    title: "Achievements",
    description: "Recognizing talent and celebrating success",
    icon: Star,
  },
  {
    title: "School & College Engagement",
    description: "Partnering with institutions to inspire growth",
    icon: GraduationCap,
  },
];

const getCategoryIcon = (title: string) => {
  const lower = (title || "").toLowerCase();
  if (lower.includes("drawing") || lower.includes("art")) return Pen;
  if (lower.includes("debate")) return MessageSquare;
  if (lower.includes("quiz") || lower.includes("knowledge")) return Brain;
  if (lower.includes("essay") || lower.includes("writing")) return FileText;
  if (lower.includes("elocution") || lower.includes("speak")) return Mic2;
  if (lower.includes("sport") || lower.includes("athletic")) return Medal;
  if (lower.includes("cultur") || lower.includes("music") || lower.includes("dance")) return Languages;
  return Sparkles;
};

// Fallback used when Supabase table is unavailable
const DEFAULT_STATS = [
  { label: "Institutions", value: "100+", icon: Building2 },
  { label: "Students Reached", value: "5K+", icon: Users },
  { label: "Events Conducted", value: "80+", icon: CalendarDays },
  { label: "Certificates Awarded", value: "5K+", icon: Award },
];

// Map icon by stat key
const STAT_ICONS: Record<string, LucideIcon> = {
  institutions: Building2,
  students_reached: Users,
  events_conducted: CalendarDays,
  certificates_awarded: Award,
};

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: Handshake,
    title: "Institution Connects",
    description:
      "Schools and colleges reach out with their requirements and preferred event categories.",
  },
  {
    step: "02",
    icon: Rocket,
    title: "Events Are Conducted",
    description:
      "Competitions are structured, communicated and executed smoothly with the institution.",
  },
  {
    step: "03",
    icon: Trophy,
    title: "Talent Is Recognized",
    description:
      "Top performers and participants are honoured with certificates, awards and appreciation.",
  },
];

const TOP_PERFORMERS = [
  { rank: 1, name: "Rahul Kumar", school: "ABC High School" },
  { rank: 2, name: "Priya Sharma", school: "XYZ School" },
  { rank: 3, name: "Arjun Reddy", school: "St. Mary's School" },
];

const GALLERY_THUMBS = [
  "/images/gallery-placeholder-1.svg",
  "/images/gallery-placeholder-2.svg",
  "/images/gallery-placeholder-3.svg",
];

const CERTS = [
  { label: "Participation Certificate", image: "/images/Participation.jpeg" },
  { label: "Winner Certificate", image: "/images/winner.jpeg" },
  { label: "Appreciation Certificate", image: "/images/appreciation.jpeg" },
];

export const revalidate = 60;

export default async function HomePage() {
  const [categoriesResult, statsResult, galleryResult] = await Promise.all([
    getPublicEventCategories(),
    getPublicWebsiteStatistics(),
    getPublicGalleryItems()
  ]);

  const categories = categoriesResult || [];

  let achievementStats = DEFAULT_STATS;
  if (statsResult && statsResult.length > 0) {
    achievementStats = statsResult.map((row) => ({
      label: row.label,
      value: row.value,
      icon: STAT_ICONS[row.key] ?? Building2,
    }));
  }

  let galleryThumbs = GALLERY_THUMBS;
  if (galleryResult && galleryResult.length > 0) {
    const firstPhotos = galleryResult
      .filter((r) => r.type !== "video" && r.image_url)
      .slice(0, 3)
      .map((r) => r.image_url as string);
    if (firstPhotos.length > 0) {
      galleryThumbs = firstPhotos.concat(
        GALLERY_THUMBS.slice(firstPhotos.length)
      );
    }
  }
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(245,158,11,0.12),transparent_55%),radial-gradient(circle_at_0%_100%,rgba(245,158,11,0.08),transparent_50%)]" />
        <div className="absolute -right-24 top-10 bottom-10 w-1/3 hidden lg:block max-w-full overflow-hidden">
          <div className="absolute inset-0 translate-x-10 -skew-x-12 bg-gradient-to-l from-gold-500/15 via-gold-500/5 to-transparent max-w-full" />
          <svg
            className="absolute inset-0 h-full w-full translate-x-4 max-w-full"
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

        <div className="relative container mx-auto max-w-7xl w-full max-w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 py-16 sm:py-20 lg:py-24 w-full max-w-full min-w-0">
            <div className="lg:col-span-7 min-w-0 max-w-full">
              <h1 className="font-sans font-extrabold tracking-tight leading-[0.95] break-words">
                <span className="block text-4xl sm:text-5xl lg:text-6xl text-white break-words">
                  EMPOWERING
                </span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl text-gold-500 break-words">
                  YOUNG MINDS
                </span>
                <span className="block mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95 break-words">
                  THROUGH COMPETITIONS
                </span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95 break-words">
                  &amp; ACTIVITIES
                </span>
              </h1>
              <p className="mt-6 max-w-xl w-full text-base sm:text-lg text-white/75 leading-relaxed break-words">
                Creating opportunities for students to participate, perform,
                achieve and be recognized.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4 w-full max-w-full min-w-0">
                <Link
                  href="/events"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98] break-words"
                >
                  EXPLORE EVENTS
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-md border-2 border-gold-500 bg-transparent px-6 py-3 text-sm font-bold tracking-wide text-gold-500 transition hover:bg-gold-500 hover:text-navy-900 active:scale-[0.98] break-words"
                >
                  ENQUIRE NOW
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative w-full max-w-full min-w-0">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-md min-w-0 overflow-hidden">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-gold-500/20 via-gold-500/5 to-transparent blur-2xl max-w-full" />
                <Image
                  src="/images/homepage.png"
                  alt="Students excelling through competitions and activities with DLS Next Gen"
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

      <section className="bg-navy-900 text-white border-t border-white/5">
        <div className="container mx-auto max-w-7xl w-full max-w-full min-w-0 px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 w-full max-w-full min-w-0">
            {HIGHLIGHTS.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.title}
                  className="flex items-start gap-4 min-w-0 max-w-full"
                >
                  <div className="flex-shrink-0">
                    <Icon className="h-7 w-7 text-gold-500" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 max-w-full">
                    <h3 className="text-sm font-bold tracking-wide text-gold-500 break-words">
                      {h.title.toUpperCase()}
                    </h3>
                    <p className="mt-1 text-sm text-white/70 leading-relaxed break-words min-w-0 max-w-full">
                      {h.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white text-navy-900">
        <div className="container mx-auto max-w-7xl w-full max-w-full min-w-0 px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12 min-w-0 max-w-full">
            <h2 className="inline-flex flex-col items-center text-2xl sm:text-3xl font-extrabold tracking-wide text-navy-900 break-words">
              OUR EVENTS
              <span className="mt-2 h-1 w-16 rounded-full bg-gold-500" aria-hidden="true" />
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 w-full max-w-full min-w-0">
            {categories.map((e) => {
              const Icon = getCategoryIcon(e.title);
              return (
                <div
                  key={e.id}
                  className="group flex flex-col items-center text-center rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-md min-w-0 max-w-full w-full break-inside-avoid"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-600 mb-3 transition group-hover:bg-gold-500 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-navy-900 leading-snug break-words min-w-0 max-w-full w-full">
                    {e.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-gray-50 text-navy-900">
        <div className="container mx-auto max-w-7xl w-full max-w-full min-w-0 px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 w-full max-w-full min-w-0">
            {achievementStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group relative flex flex-col items-center text-center rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-md min-w-0 max-w-full w-full break-inside-avoid"
                >
                  <div className="inline-flex flex-shrink-0 p-3 rounded-2xl bg-gold-50 text-gold-600 mb-4 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-white">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <div className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mb-1.5 leading-none break-words min-w-0 max-w-full w-full">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-gray-500 break-words min-w-0 max-w-full w-full">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white text-navy-900">
        <div className="container mx-auto max-w-7xl w-full max-w-full min-w-0 px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12 sm:mb-14 min-w-0 max-w-full">
            <span className="inline-block text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-gold-600 mb-3 break-words">
              OUR PROCESS
            </span>
            <h2 className="inline-flex flex-col items-center text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-wide text-navy-900 break-words">
              How We Work
              <span className="mt-3 h-1 w-16 rounded-full bg-gold-500" aria-hidden="true" />
            </h2>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-full min-w-0 overflow-hidden">
            <div
              className="hidden lg:block absolute top-[84px] left-[16.66%] right-[16.66%] h-0.5 bg-gradient-to-r from-gold-200 via-gold-400 to-gold-200 max-w-full"
              aria-hidden="true"
            />
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative group min-w-0 max-w-full w-full"
                >
                  <div className="relative flex flex-col items-center text-center rounded-2xl border border-gray-200 bg-white p-7 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-lg min-w-0 max-w-full w-full break-inside-avoid">
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
                      <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold-500 text-navy-900 font-extrabold text-sm shadow-md shadow-gold-500/25 ring-4 ring-white flex-shrink-0">
                        {item.step}
                      </div>
                    </div>
                    <div className="mt-4 inline-flex flex-shrink-0 p-4 rounded-2xl bg-navy-50 text-navy-700 mb-5 transition-all duration-300 group-hover:bg-gold-50 group-hover:text-gold-600">
                      <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-navy-900 mb-2.5 leading-snug break-words min-w-0 max-w-full w-full">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed break-words min-w-0 max-w-full w-full">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="container mx-auto max-w-7xl w-full max-w-full min-w-0 px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-full min-w-0">
            <div className="rounded-2xl bg-navy-900 p-7 text-white shadow-lg min-w-0 max-w-full w-full break-inside-avoid overflow-hidden">
              <h3 className="text-sm font-extrabold tracking-[0.14em] text-gold-500 mb-6 break-words">
                TOP PERFORMERS
              </h3>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-5 min-w-0 max-w-full w-full">
                <div className="flex-shrink-0 flex items-center justify-center min-w-0">
                  <div className="relative h-20 w-20 rounded-full overflow-hidden border border-gold-500/30 shadow-[0_0_25px_rgba(207,142,39,0.25)]">
                    <Image
                      src="/images/leader.png"
                      alt="Leaderboard podium representing top performers"
                      fill
                      sizes="80px"
                      loading="lazy"
                      className="object-contain"
                    />
                    <div className="absolute inset-0 rounded-full bg-gold-500/10 blur-xl" aria-hidden="true" />
                  </div>
                </div>
                <ol className="flex-1 space-y-3 min-w-0 max-w-full w-full">
                  {TOP_PERFORMERS.map((p) => (
                    <li key={p.rank} className="flex items-start gap-3 min-w-0 max-w-full w-full">
                      <span
                        className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          p.rank === 1
                            ? "bg-gold-500 text-navy-900"
                            : p.rank === 2
                            ? "bg-white/85 text-navy-900"
                            : "bg-white/60 text-navy-900"
                        }`}
                      >
                        {p.rank}
                      </span>
                      <div className="min-w-0 max-w-full flex-1">
                        <p className="text-sm font-semibold text-white break-words truncate">{p.name}</p>
                        <p className="text-xs text-white/65 break-words truncate">{p.school}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-6 min-w-0 max-w-full w-full">
                <Link
                  href="/leaderboard"
                  className="inline-flex w-full items-center justify-center rounded-md bg-gold-500 px-5 py-2.5 text-xs font-bold tracking-wide text-navy-900 transition hover:bg-gold-400 break-words"
                >
                  VIEW FULL LEADERBOARD
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-navy-900 p-7 text-white shadow-lg min-w-0 max-w-full w-full break-inside-avoid overflow-hidden">
              <h3 className="text-sm font-extrabold tracking-[0.14em] text-gold-500 mb-6 break-words">
                GALLERY HIGHLIGHTS
              </h3>
              <div className="grid grid-cols-3 gap-3 w-full max-w-full min-w-0">
                {galleryThumbs.map((src, i) => (
                  <div
                    key={src + i}
                    className="relative aspect-square overflow-hidden rounded-lg border border-white/10 min-w-0 max-w-full"
                  >
                    <Image
                      src={src}
                      alt={`Event gallery highlight ${i + 1}`}
                      fill
                      sizes="(max-width: 1024px) 33vw, 120px"
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 min-w-0 max-w-full w-full">
                <Link
                  href="/gallery"
                  className="inline-flex w-full items-center justify-center rounded-md bg-gold-500 px-5 py-2.5 text-xs font-bold tracking-wide text-navy-900 transition hover:bg-gold-400 break-words"
                >
                  VIEW GALLERY
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-navy-900 p-7 text-white shadow-lg min-w-0 max-w-full w-full break-inside-avoid overflow-hidden">
              <h3 className="text-sm font-extrabold tracking-[0.14em] text-gold-500 mb-6 break-words">
                CERTIFICATE PREVIEW
              </h3>
              <div className="grid grid-cols-3 gap-3 w-full max-w-full min-w-0">
                {CERTS.map((c) => (
                  <div
                    key={c.label}
                    className="relative aspect-[3/4] overflow-hidden rounded-md border border-gold-500/40 bg-white/5 min-w-0 max-w-full"
                    title={c.label}
                  >
                    <Image
                      src={c.image}
                      alt={c.label}
                      fill
                      sizes="(max-width: 1024px) 33vw, 140px"
                      loading="lazy"
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 min-w-0 max-w-full w-full">
                <Link
                  href="/certificates"
                  className="inline-flex w-full items-center justify-center rounded-md bg-gold-500 px-5 py-2.5 text-xs font-bold tracking-wide text-navy-900 transition hover:bg-gold-400 break-words"
                >
                  VIEW CERTIFICATES
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 pb-16 sm:pb-20">
        <div className="container mx-auto max-w-7xl w-full max-w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-navy-900 px-6 sm:px-8 lg:px-12 py-10 sm:py-12 sm:py-14 text-white shadow-xl w-full max-w-full min-w-0">
            <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 sm:gap-10 w-full max-w-full min-w-0">
              <div className="lg:col-span-8 min-w-0 max-w-full w-full">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight break-words">
                  <span className="block text-gold-500 break-words">
                    BRING ENGAGING COMPETITIONS
                  </span>
                  <span className="block text-white break-words">TO YOUR INSTITUTION</span>
                </h2>
                <p className="mt-4 max-w-xl w-full text-sm sm:text-base text-white/75 leading-relaxed break-words min-w-0">
                  We partner with schools and colleges to conduct inspiring
                  competitions and activities for students.
                </p>
                <div className="mt-8 flex flex-wrap gap-4 min-w-0 max-w-full w-full">
                  <Link
                    href="/contact"
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-md bg-gold-500 px-7 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98] break-words"
                  >
                    ENQUIRE NOW
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-4 relative hidden sm:block max-w-full min-w-0 w-full">
                <div className="relative h-44 w-full opacity-90 overflow-hidden max-w-full min-w-0">
                  <Image
                    src="/images/event.png"
                    alt="Students participating in DLS Next Gen competitions and activities"
                    fill
                    sizes="(max-width: 1024px) 300px, 360px"
                    loading="lazy"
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
