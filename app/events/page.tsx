import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  ArrowRight,
  Trophy,
  Award,
  GraduationCap,
  Sparkles,
  Pencil,
  MessageSquare,
  Brain,
  FileText,
  Mic,
  Star,
  CheckCircle2,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "DLS Next Gen Events | Competitions & Activities",
  description:
    "Explore competitions and activities conducted by DLS Next Gen for students across schools and colleges.",
  alternates: {
    canonical: "/events",
  },
  openGraph: {
    title: "DLS Next Gen Events | Competitions & Activities",
    description:
      "Explore competitions and activities conducted by DLS Next Gen for students across schools and colleges.",
    url: "https://dlsnextgen.com/events",
    type: "website",
    images: [
      {
        url: "/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "DLS Next Gen Events",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DLS Next Gen Events | Competitions & Activities",
    description:
      "Explore competitions and activities conducted by DLS Next Gen for students across schools and colleges.",
    images: ["/logo.jpeg"],
  },
};

const EVENT_CATEGORIES = [
  {
    icon: Pencil,
    title: "Drawing Competition",
    description:
      "Encouraging creativity, imagination and artistic expression.",
  },
  {
    icon: MessageSquare,
    title: "Debate Competition",
    description:
      "Building confidence, communication and thoughtful expression.",
  },
  {
    icon: Brain,
    title: "Quiz Competition",
    description: "Promoting knowledge, curiosity and quick thinking.",
  },
  {
    icon: FileText,
    title: "Essay Competition",
    description:
      "Encouraging ideas, writing skills and thoughtful expression.",
  },
  {
    icon: Mic,
    title: "Elocution",
    description:
      "Developing public speaking, confidence and communication.",
  },
  {
    icon: Trophy,
    title: "Sports",
    description:
      "Encouraging teamwork, discipline and healthy competition.",
  },
  {
    icon: Sparkles,
    title: "Cultural Activities",
    description: "Celebrating creativity, culture and student talent.",
  },
  {
    icon: Star,
    title: "Other Competitions",
    description:
      "Discover more activities designed to encourage participation and achievement.",
  },
] as const;

export default function EventsPage() {
  return (
    <div className="animate-fade-in">
      {/* ============================================================ */}
      {/*  SECTION 1 — PAGE HERO                                        */}
      {/* ============================================================ */}
      <section
        aria-labelledby="events-hero-heading"
        className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-white"
      >
        <div className="absolute inset-0 opacity-20 bg-pattern-dots pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-32 w-[500px] h-[500px] rounded-full bg-navy-600/25 blur-3xl pointer-events-none" />

        <Container size="xl" className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 py-20 sm:py-24 lg:py-28 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 mb-5 px-3.5 py-1.5 rounded-full bg-white/10 border border-gold-500/30 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-gold-400">
                  DLS NEXT GEN
                </span>
              </div>

              <h1
                id="events-hero-heading"
                className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.2rem] xl:text-[3.6rem] leading-[1.08] tracking-tight mb-6"
              >
                <span className="text-gradient-gold">Our Events</span>
              </h1>

              <p className="text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed mb-9">
                Creating opportunities for students to participate, perform and
                grow through engaging competitions and activities.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link href="/contact" className="inline-flex">
                  <Button
                    variant="primary"
                    size="lg"
                    className="!bg-gold-500 hover:!bg-gold-400 !text-navy-900 font-extrabold shadow-xl shadow-gold-500/25 active:scale-[0.98] !px-7 tracking-wide"
                  >
                    ENQUIRE NOW
                    <ArrowRight size={18} aria-hidden="true" />
                  </Button>
                </Link>
                <Link href="/about" className="inline-flex">
                  <Button
                    variant="outline"
                    size="lg"
                    className="!border-white/35 !text-white hover:!bg-white/10 hover:!border-white/60 font-bold !px-7 tracking-wide"
                  >
                    ABOUT US
                  </Button>
                </Link>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-5 sm:gap-6 max-w-md">
                {[
                  { label: "Categories", value: "8+" },
                  { label: "Activities", value: "Varied" },
                  { label: "Levels", value: "All" },
                ].map((s, i) => (
                  <div key={i}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-display font-extrabold text-2xl sm:text-3xl text-gold-400 mb-1">
                      {s.value}
                    </dd>
                    <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white/60">
                      {s.label}
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            {/* RIGHT: Visual */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative">
                <div className="absolute -inset-4 sm:-inset-6 rounded-[2rem] bg-gradient-to-br from-gold-500/30 via-gold-500/10 to-transparent blur-2xl" />
                <div className="relative rounded-2xl sm:rounded-[1.75rem] overflow-hidden border border-white/15 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.45)]">
                  <Image
                    src="/images/event-placeholder.svg"
                    alt="Students participating in a quiz competition on stage"
                    width={900}
                    height={1100}
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="w-full h-[380px] sm:h-[460px] lg:h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-navy-950/10 to-transparent pointer-events-none" />

                  <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
                    <div className="flex items-center gap-3 sm:gap-4 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 sm:px-5 sm:py-4 shadow-2xl border border-gold-500/20">
                      <div className="p-3 rounded-xl bg-gold-50 border border-gold-100">
                        <Award size={26} className="text-gold-600" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-bold uppercase tracking-widest text-gold-600 mb-0.5">
                          Competitions &amp; Activities
                        </div>
                        <div className="font-display font-bold text-navy-900 leading-tight text-sm sm:text-base">
                          Designed for every student to take part
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-gold-500 text-navy-900 shadow-md shadow-gold-500/30">
                        <Users size={20} aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden sm:flex absolute -top-4 -right-2 items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-xl border border-gray-100">
                  <div className="p-2.5 rounded-xl bg-navy-50 text-navy-700">
                    <Trophy size={22} aria-hidden="true" />
                  </div>
                  <div className="leading-tight">
                    <div className="text-xs text-gray-500">8 Event Types</div>
                    <div className="font-bold text-navy-900 text-sm">
                      Academic &amp; Beyond
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>

        <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 bg-gradient-to-b from-transparent to-white pointer-events-none" />
      </section>

      {/* ============================================================ */}
      {/*  SECTION 2 — FEATURE / INTRO                                  */}
      {/* ============================================================ */}
      <section
        aria-labelledby="intro-heading"
        className="py-18 sm:py-24 bg-white"
        style={{ paddingTop: "5rem", paddingBottom: "4rem" }}
      >
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <span className="section-title__eyebrow">OUR EVENTS</span>
              <h2
                id="intro-heading"
                className="font-display font-bold text-h2 sm:text-h1 text-navy-900 mt-3 mb-6 leading-tight"
              >
                Opportunities for Every Student
              </h2>

              <div className="space-y-4">
                <p className="text-body-lg text-gray-700 leading-relaxed">
                DLS NEXT GEN provides different types of competitions and
                activities across educational levels — from schools through degree
                colleges. Each category is designed to be inclusive, engaging and
                meaningful for participants.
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
              <div className="relative">
                <div className="absolute -inset-3 sm:-inset-4 rounded-[1.75rem] bg-gradient-to-br from-navy-900/10 via-transparent to-gold-500/15 blur-2xl" />
                <div className="relative rounded-[1.5rem] overflow-hidden border border-gray-100 shadow-xl shadow-navy-900/5">
                  <Image
                    src="/images/event-placeholder.svg"
                    alt="Students celebrating around a competition display board"
                    width={700}
                    height={700}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="w-full h-[340px] sm:h-[420px] object-cover"
                    loading="lazy"
                  />
                  <Badge
                    variant="gold"
                    className="absolute top-4 left-4 shadow-md px-3.5 py-1.5 text-xs font-bold tracking-widest uppercase"
                  >
                    <GraduationCap size={12} className="mr-1.5" aria-hidden="true" />
                    All Levels
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 3 — EVENT CATEGORIES (exact 8)                      */}
      {/* ============================================================ */}
      <section
        aria-labelledby="categories-heading"
        className="py-20 sm:py-24 bg-gray-50 border-y border-gray-100"
      >
        <Container size="xl">
          <SectionTitle
            eyebrow="EVENT CATEGORIES"
            title="Competitions & Activities"
            description="Eight categories of events designed for students across schools and colleges."
          />
          <h2 id="categories-heading" className="sr-only">
            Event Categories
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {EVENT_CATEGORIES.map((event) => {
              const Icon = event.icon;
              return (
                <Card
                  key={event.title}
                  variant="hover"
                  className="group h-full !border-gray-100 group-hover:!border-gold-300"
                >
                  <CardContent className="pt-6 h-full flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="inline-flex p-3.5 rounded-2xl bg-gold-50 text-gold-600 group-hover:bg-gold-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-gold-500/25 transition-all duration-300">
                        <Icon size={26} aria-hidden="true" />
                      </div>
                      <div className="w-2 h-2 mt-2 rounded-full bg-gold-500/20 group-hover:bg-gold-500 transition-colors duration-300" />
                    </div>

                    <h3 className="font-display font-bold text-xl text-navy-900 mb-3 leading-snug">
                      {event.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-5">
                      {event.description}
                    </p>

                    <div className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-600 group-hover:gap-2.5 transition-all duration-300">
                      Learn more
                      <ArrowRight size={14} aria-hidden="true" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 4 — VISUAL HIGHLIGHTS BANNER                          */}
      {/* ============================================================ */}
      <section
        aria-labelledby="highlights-heading"
        className="py-20 sm:py-24 bg-white"
      >
        <Container size="xl">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-gray-100 shadow-[0_30px_60px_-20px_rgba(10,26,47,0.18)]">
            <Image
              src="/images/event-placeholder.svg"
              alt="Wide shot of a student award ceremony with trophies on display"
              width={1600}
              height={900}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-900/55 to-navy-950/30" />

            <div className="absolute inset-0 flex items-center">
              <div className="w-full px-6 sm:px-10 lg:px-14">
                <div className="max-w-2xl text-left text-white">
                  <Badge
                    variant="gold"
                    className="mb-4 px-4 py-1.5 text-[11px] font-bold tracking-[0.22em] uppercase shadow-md"
                  >
                    <Trophy size={12} className="mr-1.5 fill-navy-900 text-navy-900" aria-hidden="true" />
                    EVENT HIGHLIGHTS
                  </Badge>
                  <h2
                    id="highlights-heading"
                    className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight mb-4"
                  >
                    Celebrating Talent, <br className="hidden sm:block" />
                    <span className="text-gradient-gold">Effort &amp; Achievement</span>
                  </h2>
                  <p className="text-base sm:text-lg text-white/80 mb-8 leading-relaxed max-w-xl">
                    A glimpse of competitions and activities conducted for designed to bring
                    students together in the best in friendly, constructive
                    and creative competition.
                  </p>
                  <Link href="/gallery" className="inline-flex">
                    <Button
                      variant="outline"
                      size="lg"
                      className="!border-white/35 !text-white hover:!bg-white/10 hover:!border-white/60 font-bold !px-7 tracking-wide"
                    >
                      View Gallery
                      <ArrowRight size={18} aria-hidden="true" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 5 — CTA                                               */}
      {/* ============================================================ */}
      <section
        aria-labelledby="cta-heading"
        className="pb-20 sm:pb-24 bg-white"
      >
        <Container size="xl">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-white border border-white/10 shadow-[0_40px_80px_-25px_rgba(10,26,47,0.45)]">
            <div className="absolute inset-0 opacity-[0.12] bg-pattern-dots pointer-events-none" />
            <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-gold-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-[480px] h-[480px] rounded-full bg-navy-600/25 blur-3xl pointer-events-none" />

            {/* Decorative right-side event visual */}
            <div
              aria-hidden="true"
              className="hidden lg:flex absolute right-0 top-0 bottom-0 w-[46%] items-end justify-end pointer-events-none"
            >
              <div className="relative w-full h-full">
                <Image
                  src="/images/achievement-placeholder.svg"
                  alt=""
                  width={700}
                  height={900}
                  className="w-full h-full object-cover opacity-70 mix-blend-lighten"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-navy-900/85" />
              </div>
            </div>

            <div className="relative px-6 sm:px-10 lg:px-14 py-14 sm:py-18 lg:py-20 max-w-3xl text-center lg:text-left mx-auto lg:mx-0">
              <Badge
                variant="gold"
                className="mb-4 px-4 py-1.5 text-[11px] font-bold tracking-[0.22em] uppercase"
              >
                <Users size={12} className="mr-1.5 fill-navy-900 text-navy-900" aria-hidden="true" />
                FOR SCHOOLS &amp; COLLEGES
              </Badge>

              <h2
                id="cta-heading"
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight mb-5"
              >
                Interested in Conducting{" "}
                <span className="text-gradient-gold">
                  Competitions at Your Institution?</span>
              </h2>

              <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto lg:mx-0 mb-9 leading-relaxed">
                Schools and colleges can connect with DLS NEXT GEN to explore
                suitable competitions and activities for their students.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link href="/contact" className="inline-flex w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto !bg-gold-500 hover:!bg-gold-400 !text-navy-900 font-extrabold shadow-xl shadow-gold-500/25 active:scale-[0.98] !px-8 tracking-wide"
                  >
                    ENQUIRE NOW
                    <ArrowRight size={18} aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ============================================================ */}
      {/*  FOOTER — mounted globally via layout (not duplicated here) */}
      {/* ============================================================ */}
    </div>
  );
}
