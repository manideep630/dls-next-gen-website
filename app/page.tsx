import Image from "next/image";
import Link from "next/link";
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
  CheckCircle2,
  CalendarDays,
  Handshake,
  Rocket,
  Building2,
} from "lucide-react";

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

const EVENTS = [
  { title: "Drawing Competition", icon: Pen },
  { title: "Debate Competition", icon: MessageSquare },
  { title: "Quiz Competition", icon: Brain },
  { title: "Essay Competition", icon: FileText },
  { title: "Elocution", icon: Mic2 },
  { title: "Sports", icon: Medal },
  { title: "Cultural Activities", icon: Languages },
  { title: "Other Competitions", icon: Sparkles },
];

const ACHIEVEMENT_STATS = [
  { label: "Institutions", value: "100+", icon: Building2 },
  { label: "Students Reached", value: "5K+", icon: Users },
  { label: "Events Conducted", value: "80+", icon: CalendarDays },
  { label: "Certificates Awarded", value: "5K+", icon: Award },
];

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
  { label: "Participation Certificate" },
  { label: "Winner Certificate" },
  { label: "Appreciation Certificate" },
];

export default function HomePage() {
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
                  EMPOWERING
                </span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl text-gold-500">
                  YOUNG MINDS
                </span>
                <span className="block mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95">
                  THROUGH COMPETITIONS
                </span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95">
                  &amp; ACTIVITIES
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
                Creating opportunities for students to participate, perform,
                achieve and be recognized.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/events"
                  className="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                >
                  EXPLORE EVENTS
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md border-2 border-gold-500 bg-transparent px-6 py-3 text-sm font-bold tracking-wide text-gold-500 transition hover:bg-gold-500 hover:text-navy-900 active:scale-[0.98]"
                >
                  ENQUIRE NOW
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-gold-500/20 via-gold-500/5 to-transparent blur-2xl" />
                <Image
                  src="/images/hero-placeholder.svg"
                  alt="Trophy representing student achievement and competition excellence"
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
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {HIGHLIGHTS.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.title}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0">
                    <Icon className="h-7 w-7 text-gold-500" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold tracking-wide text-gold-500">
                      {h.title.toUpperCase()}
                    </h3>
                    <p className="mt-1 text-sm text-white/70 leading-relaxed">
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
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="inline-flex flex-col items-center text-2xl sm:text-3xl font-extrabold tracking-wide text-navy-900">
              OUR EVENTS
              <span className="mt-2 h-1 w-16 rounded-full bg-gold-500" aria-hidden="true" />
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {EVENTS.map((e) => {
              const Icon = e.icon;
              return (
                <div
                  key={e.title}
                  className="group flex flex-col items-center text-center rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-50 text-gold-600 mb-3 transition group-hover:bg-gold-500 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-navy-900 leading-snug">
                    {e.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-gray-50 text-navy-900">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {ACHIEVEMENT_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group relative flex flex-col items-center text-center rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-md"
                >
                  <div className="inline-flex p-3 rounded-2xl bg-gold-50 text-gold-600 mb-4 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-white">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <div className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mb-1.5 leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-gray-500">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white text-navy-900">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12 sm:mb-14">
            <span className="inline-block text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-gold-600 mb-3">
              OUR PROCESS
            </span>
            <h2 className="inline-flex flex-col items-center text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-wide text-navy-900">
              How We Work
              <span className="mt-3 h-1 w-16 rounded-full bg-gold-500" aria-hidden="true" />
            </h2>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            <div
              className="hidden lg:block absolute top-[84px] left-[16.66%] right-[16.66%] h-0.5 bg-gradient-to-r from-gold-200 via-gold-400 to-gold-200"
              aria-hidden="true"
            />
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative group"
                >
                  <div className="relative flex flex-col items-center text-center rounded-2xl border border-gray-200 bg-white p-7 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-lg">
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
                      <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold-500 text-navy-900 font-extrabold text-sm shadow-md shadow-gold-500/25 ring-4 ring-white">
                        {item.step}
                      </div>
                    </div>
                    <div className="mt-4 inline-flex p-4 rounded-2xl bg-navy-50 text-navy-700 mb-5 transition-all duration-300 group-hover:bg-gold-50 group-hover:text-gold-600">
                      <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-navy-900 mb-2.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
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
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-navy-900 p-7 text-white shadow-lg">
              <h3 className="text-sm font-extrabold tracking-[0.14em] text-gold-500 mb-6">
                TOP PERFORMERS
              </h3>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-5">
                <div className="flex-shrink-0 flex items-center justify-center">
                  <div className="relative h-20 w-20">
                    <Trophy
                      className="h-full w-full text-gold-500"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 rounded-full bg-gold-500/10 blur-xl" aria-hidden="true" />
                  </div>
                </div>
                <ol className="flex-1 space-y-3">
                  {TOP_PERFORMERS.map((p) => (
                    <li key={p.rank} className="flex items-start gap-3">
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
                      <div>
                        <p className="text-sm font-semibold text-white">{p.name}</p>
                        <p className="text-xs text-white/65">{p.school}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-6">
                <Link
                  href="/leaderboard"
                  className="inline-flex w-full items-center justify-center rounded-md bg-gold-500 px-5 py-2.5 text-xs font-bold tracking-wide text-navy-900 transition hover:bg-gold-400"
                >
                  VIEW FULL LEADERBOARD
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-navy-900 p-7 text-white shadow-lg">
              <h3 className="text-sm font-extrabold tracking-[0.14em] text-gold-500 mb-6">
                GALLERY HIGHLIGHTS
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {GALLERY_THUMBS.map((src, i) => (
                  <div
                    key={src + i}
                    className="relative aspect-square overflow-hidden rounded-lg border border-white/10"
                  >
                    <Image
                      src={src}
                      alt={`Event gallery highlight ${i + 1}`}
                      fill
                      sizes="(max-width: 1024px) 33vw, 120px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  href="/gallery"
                  className="inline-flex w-full items-center justify-center rounded-md bg-gold-500 px-5 py-2.5 text-xs font-bold tracking-wide text-navy-900 transition hover:bg-gold-400"
                >
                  VIEW GALLERY
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-navy-900 p-7 text-white shadow-lg">
              <h3 className="text-sm font-extrabold tracking-[0.14em] text-gold-500 mb-6">
                CERTIFICATE PREVIEW
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {CERTS.map((c, i) => (
                  <div
                    key={c.label}
                    className="relative aspect-[3/4] overflow-hidden rounded-md border border-gold-500/40 bg-white/5"
                    title={c.label}
                  >
                    <Image
                      src="/images/certificate-placeholder.svg"
                      alt={c.label}
                      fill
                      sizes="(max-width: 1024px) 33vw, 140px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  href="/certificates"
                  className="inline-flex w-full items-center justify-center rounded-md bg-gold-500 px-5 py-2.5 text-xs font-bold tracking-wide text-navy-900 transition hover:bg-gold-400"
                >
                  VIEW CERTIFICATES
                </Link>
              </div>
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
                    BRING ENGAGING COMPETITIONS
                  </span>
                  <span className="block text-white">TO YOUR INSTITUTION</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed">
                  We partner with schools and colleges to conduct inspiring
                  competitions and activities for students.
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
                    src="/images/event-placeholder.svg"
                    alt="Institution building representing schools and colleges"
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
