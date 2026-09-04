import Image from "next/image";
import Link from "next/link";
import {
  Users,
  Target,
  Award,
  HeartHandshake,
  Brain,
  Pencil,
  Mic,
  Trophy,
  Sparkles,
  Shield,
  Lightbulb,
  HandHeart,
  TrendingUp,
} from "lucide-react";

const WHO_WE_ARE = [
  { icon: Users, title: "Student-first approach" },
  { icon: Target, title: "Variety of activities" },
  { icon: Award, title: "Constructive recognition" },
  { icon: HeartHandshake, title: "Holistic development" },
];

const WHAT_WE_DO = [
  {
    icon: Brain,
    title: "Academic Competitions",
    desc: "Quizzes, essays and knowledge challenges.",
  },
  {
    icon: Pencil,
    title: "Creative Activities",
    desc: "Drawing, writing and visual expression.",
  },
  {
    icon: Mic,
    title: "Speaking Activities",
    desc: "Debate, elocution and public speaking.",
  },
  {
    icon: Trophy,
    title: "Sports",
    desc: "Teamwork, discipline and athletic events.",
  },
  {
    icon: Sparkles,
    title: "Cultural Activities",
    desc: "Dance, music and cultural engagement.",
  },
  {
    icon: Award,
    title: "Student Recognition",
    desc: "Certificates, awards and honours.",
  },
];

const CORE_VALUES = [
  {
    icon: Shield,
    title: "Integrity & Fair Play",
    description:
      "Upholding honest, transparent and fair competition standards across every event.",
  },
  {
    icon: Lightbulb,
    title: "Inclusive Participation",
    description:
      "Designed so every student — regardless of background — can take part with confidence.",
  },
  {
    icon: HandHeart,
    title: "Constructive Recognition",
    description:
      "Rewarding effort, improvement and genuine participation alongside top performance.",
  },
  {
    icon: TrendingUp,
    title: "Growth Mindset",
    description:
      "Every competition is framed as a learning step, not just a final result.",
  },
];

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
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
              <span className="inline-block text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-gold-500 mb-4">
                ABOUT DLS NEXT GEN
              </span>
              <h1 className="font-sans font-extrabold tracking-tight leading-[1.05] text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
                Empowering Students Through Opportunities to{" "}
                <span className="text-gold-500">Participate</span>,{" "}
                <span className="text-gold-500">Perform</span> &amp;{" "}
                <span className="text-gold-500">Achieve</span>
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-white/75 leading-relaxed mb-9">
                Creating meaningful opportunities for students through
                competitions, activities and recognition.
              </p>
              <div className="flex flex-wrap items-center gap-4">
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
              <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
                <div className="absolute -inset-12 bg-[radial-gradient(ellipse_at_50%_45%,rgba(245,158,11,0.28),rgba(245,158,11,0.09)_45%,transparent_72%)] blur-3xl pointer-events-none" aria-hidden="true" />
                <div className="absolute -inset-6 bg-[radial-gradient(circle_at_55%_38%,rgba(245,158,11,0.22),rgba(245,158,11,0.06)_55%,transparent_75%)] blur-2xl pointer-events-none" aria-hidden="true" />
                <div className="relative w-full aspect-[3/4] [mask-image:radial-gradient(ellipse_92%_86%_at_55%_50%,rgba(0,0,0,1)_52%,rgba(0,0,0,0.9)_70%,rgba(0,0,0,0.5)_86%,transparent_97%)] [-webkit-mask-image:radial-gradient(ellipse_92%_86%_at_55%_50%,rgba(0,0,0,1)_52%,rgba(0,0,0,0.9)_70%,rgba(0,0,0,0.5)_86%,transparent_97%)]">
                  <Image
                    src="/images/about.jpeg"
                    alt="About DLS Next Gen — empowering students through competitions and recognition"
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
          <div className="text-center mb-12">
            <h2 className="inline-flex flex-col items-center text-2xl sm:text-3xl font-extrabold tracking-wide text-navy-900">
              WHO WE ARE
              <span className="mt-2 h-1 w-16 rounded-full bg-gold-500" aria-hidden="true" />
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {WHO_WE_ARE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex flex-col items-center text-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-50 text-gold-600 mb-4 transition group-hover:bg-gold-500 group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-navy-900 leading-snug">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 text-navy-900">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="inline-flex flex-col items-center text-2xl sm:text-3xl font-extrabold tracking-wide text-navy-900">
              WHAT WE DO
              <span className="mt-2 h-1 w-16 rounded-full bg-gold-500" aria-hidden="true" />
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {WHAT_WE_DO.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-50 text-gold-600 mb-4 transition group-hover:bg-gold-500 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-lg text-navy-900 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 text-white border-y border-white/5">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12 sm:mb-14">
            <span className="inline-block text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-gold-500 mb-3">
              OUR FOUNDATION
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-white leading-tight">
              Core Values That Guide Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {CORE_VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/40 hover:bg-white/[0.07]"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-gold-500/5 blur-2xl pointer-events-none group-hover:bg-gold-500/10 transition-all duration-300" />
                  <div className="relative">
                    <div className="inline-flex p-3.5 rounded-2xl bg-gold-500/15 text-gold-400 border border-gold-500/20 mb-5 group-hover:bg-gold-500 group-hover:text-navy-900 transition-all duration-300">
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2.5 leading-tight">
                      {value.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-navy-900 px-8 py-12 sm:px-12 sm:py-14 text-white shadow-xl">
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
              <div className="w-full lg:w-[55%] flex flex-col justify-center">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  <span className="block text-gold-500">
                    BRING MEANINGFUL COMPETITIONS
                  </span>
                  <span className="block text-white">TO YOUR INSTITUTION</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed">
                  Partner with schools and colleges to conduct inspiring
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
              <div className="w-full lg:w-[40%] flex justify-center lg:justify-end">
                <div className="relative flex items-center justify-center w-full max-w-[320px] sm:max-w-[360px] rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6 backdrop-blur-sm">
                  <div className="relative aspect-[4/3] w-full opacity-90">
                    <Image
                      src="/images/about-placeholder.svg"
                      alt="Institution engagement"
                      fill
                      sizes="(max-width: 1024px) 320px, 360px"
                      className="object-contain drop-shadow-md"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
