"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  X,
  ArrowRight,
  Crown,
  Sparkles,
  HeartHandshake,
  FileText,
} from "lucide-react";

type CertVariant = "participation" | "winner" | "appreciation";

const CERTIFICATES: {
  id: CertVariant;
  title: string;
  tagline: string;
  image: string;
  description: string;
  features: string[];
  icon: typeof Award;
}[] = [
  {
    id: "participation",
    title: "Participation Certificate",
    tagline: "For Every Participant",
    image: "/images/certificate-placeholder.svg",
    description:
      "Recognises sincere effort and active participation of every student taking part in DLS NEXT GEN competitions and activities.",
    features: [
      "Custom participant details",
      "Event & institution branding",
      "Standard premium paper format",
      "Authorised DLS NEXT GEN seal",
    ],
    icon: FileText,
  },
  {
    id: "winner",
    title: "Winner Certificate",
    tagline: "For Top Performers",
    image: "/images/certificate-placeholder.svg",
    description:
      "Honours the highest achievers with a distinguished certificate that marks their placement in the competition rankings.",
    features: [
      "Rank & position mention",
      "Winner-grade gold accents",
      "Trophy & award insignia",
      "Signed by DLS NEXT GEN",
    ],
    icon: Crown,
  },
  {
    id: "appreciation",
    title: "Appreciation Certificate",
    tagline: "For Special Recognition",
    image: "/images/certificate-placeholder.svg",
    description:
      "Acknowledges students, volunteers or institutions that demonstrate exceptional support, creativity or outstanding contribution.",
    features: [
      "Personalised message area",
      "Creative decorative borders",
      "Signature of authority",
      "High-quality finish options",
    ],
    icon: HeartHandshake,
  },
];

export default function CertificatesPage() {
  const [previewId, setPreviewId] = React.useState<CertVariant | null>(null);

  const activeCert = CERTIFICATES.find((c) => c.id === previewId) ?? null;

  React.useEffect(() => {
    if (previewId !== null) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [previewId]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
                  PREMIUM
                </span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl text-gold-500">
                  CERTIFICATES
                </span>
                <span className="block mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95">
                  RECOGNITION &amp;
                </span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95">
                  AWARDS
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
                Premium certificates that celebrate participation,
                achievement and appreciation. Every certificate is carefully
                designed to recognise effort, talent and genuine accomplishment.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                >
                  GET CERTIFICATES
                </Link>
                <button
                  type="button"
                  onClick={() => setPreviewId("winner")}
                  className="inline-flex items-center justify-center rounded-md border-2 border-gold-500 bg-transparent px-6 py-3 text-sm font-bold tracking-wide text-gold-500 transition hover:bg-gold-500 hover:text-navy-900 active:scale-[0.98]"
                >
                  VIEW SAMPLE
                  <Sparkles size={16} className="ml-2" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-gold-500/20 via-gold-500/5 to-transparent blur-2xl" />
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-xl rotate-[-2deg]">
                  <Image
                    src="/images/certificate-placeholder.svg"
                    alt="Sample certificate preview representing DLS Next Gen awards"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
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
              CERTIFICATE TYPES
            </span>
            <h2 className="inline-flex flex-col items-center text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-wide text-navy-900">
              Three Ways to Recognise Excellence
              <span className="mt-3 h-1 w-16 rounded-full bg-gold-500" aria-hidden="true" />
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-gray-600 leading-relaxed">
              From participation to top rankings to special contributions —
              every certificate celebrates a meaningful milestone for the student
              and the institution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {CERTIFICATES.map((cert) => {
              const Icon = cert.icon;
              return (
                <div
                  key={cert.id}
                  className="group flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-md"
                >
                  <div className="relative h-2 w-full rounded-t-2xl bg-gold-500" />
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="inline-flex p-3.5 rounded-2xl bg-gold-50 text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-colors duration-300">
                        <Icon size={24} aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-50 text-gold-600 border border-gold-200 text-[11px] font-bold uppercase tracking-wider">
                        Authentic
                      </span>
                    </div>

                    <div className="mb-4">
                      <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-600 mb-1.5">
                        {cert.tagline}
                      </div>
                      <h3 className="font-display font-extrabold text-xl sm:text-2xl text-navy-900 leading-tight">
                        {cert.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed mb-5">
                      {cert.description}
                    </p>

                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-50 border border-gray-100 mb-5 group-hover:border-gold-200 transition-colors duration-300">
                      <Image
                        src={cert.image}
                        alt={`${cert.title} sample design`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>

                    <ul className="space-y-2.5 mb-6">
                      {cert.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={16}
                            className="text-gold-500 flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="text-sm font-medium text-navy-900 leading-snug">
                            {f}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-center gap-3 pt-4 border-t border-gray-100">
                      <button
                        type="button"
                        onClick={() => setPreviewId(cert.id)}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-navy-800 active:scale-[0.98]"
                      >
                        VIEW SAMPLE
                      </button>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center rounded-md border-2 border-gold-500 px-4 py-3 text-xs font-bold uppercase tracking-wider text-gold-600 transition hover:bg-gold-500 hover:text-white active:scale-[0.98]"
                        aria-label={`Enquire about ${cert.title}`}
                      >
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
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
                    HONOUR EVERY ACHIEVEMENT
                  </span>
                  <span className="block text-white">WITH PREMIUM CERTIFICATES</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed">
                  Conduct competitions through DLS NEXT GEN and receive
                  professionally designed certificates for every participant,
                  winner and contributor.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md bg-gold-500 px-7 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                  >
                    ENQUIRE NOW
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/gallery"
                    className="inline-flex items-center justify-center rounded-md border-2 border-gold-500 bg-transparent px-7 py-3 text-sm font-bold tracking-wide text-gold-500 transition hover:bg-gold-500 hover:text-navy-900 active:scale-[0.98]"
                  >
                    EXPLORE GALLERY
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-4 relative hidden sm:block">
                <div className="relative h-44 w-full opacity-90">
                  <Image
                    src="/images/certificate-placeholder.svg"
                    alt="Certificate representing recognition and achievement"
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

      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCert.title} — Sample preview`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-900/95 backdrop-blur-md p-4 sm:p-8 animate-fade-in"
          onClick={() => setPreviewId(null)}
        >
          <button
            type="button"
            onClick={() => setPreviewId(null)}
            aria-label="Close certificate preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
          >
            <X size={22} aria-hidden="true" />
          </button>

          <div
            className="relative w-full max-w-4xl animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-xl bg-white">
              <Image
                src={activeCert.image}
                alt={`${activeCert.title} — high-resolution sample preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
            <div className="mt-5 sm:mt-6 text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-500">
                <Award size={12} aria-hidden="true" />
                Certificate Sample · {activeCert.tagline}
              </div>
              <h2 className="font-display font-extrabold text-white text-xl sm:text-2xl mb-2 leading-tight">
                {activeCert.title}
              </h2>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                {activeCert.description}
              </p>
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/contact" className="inline-flex w-full sm:w-auto" onClick={() => setPreviewId(null)}>
                  <span className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy-900 shadow-md shadow-gold-500/25 transition hover:bg-gold-400">
                    GET THIS CERTIFICATE
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setPreviewId(null)}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-md border-2 border-white/35 bg-transparent px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/10"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
