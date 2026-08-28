"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  Film,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  ArrowRight,
  Clock,
  Award,
} from "lucide-react";

type TabId = "photos" | "videos";

const PHOTOS = [
  {
    src: "/images/gallery-placeholder-1.svg",
    title: "Drawing Competition Finals",
    description: "Students showcasing artistic talent at the regional level.",
  },
  {
    src: "/images/gallery-placeholder-2.svg",
    title: "Inter-School Quiz Championship",
    description: "Final round of the General Knowledge Quiz held at the city level.",
  },
  {
    src: "/images/gallery-placeholder-3.svg",
    title: "Award Ceremony",
    description: "Top performers being recognised with certificates and trophies.",
  },
  {
    src: "/images/gallery-placeholder-4.svg",
    title: "Debate Competition",
    description: "Students engaging in a spirited debate round on stage.",
  },
  {
    src: "/images/gallery-placeholder-1.svg",
    title: "Cultural Fest Evening",
    description: "A glimpse of the cultural performances presented by students.",
  },
  {
    src: "/images/gallery-placeholder-2.svg",
    title: "Sports Day Highlights",
    description: "Moments captured during the annual sports meet celebrations.",
  },
  {
    src: "/images/gallery-placeholder-3.svg",
    title: "Elocution Event",
    description: "Confident speakers presenting their views in the elocution round.",
  },
  {
    src: "/images/gallery-placeholder-4.svg",
    title: "Essay Writing Session",
    description: "Students focused on writing during the essay competition.",
  },
  {
    src: "/images/gallery-placeholder-1.svg",
    title: "Group Participation",
    description: "Students from various institutions gathering before the event.",
  },
];

const VIDEOS = [
  {
    title: "Annual Competitions Highlights",
    description: "A 2-minute recap of the main competitions, ceremonies and cultural moments conducted this year.",
    duration: "2:14",
    youtubeId: "",
  },
  {
    title: "Award Ceremony — Full Coverage",
    description: "Watch the complete award ceremony with speeches, trophies and certificate distributions.",
    duration: "14:30",
    youtubeId: "",
  },
  {
    title: "Drawing Competition — Timelapse",
    description: "Behind-the-scenes timelapse of participants creating their entries during the drawing finals.",
    duration: "3:48",
    youtubeId: "",
  },
  {
    title: "Debate Finals — Highlights",
    description: "Key moments from the inter-institutional debate final round featuring top speakers.",
    duration: "5:22",
    youtubeId: "",
  },
];

export default function GalleryPage() {
  const [tab, setTab] = React.useState<TabId>("photos");
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const [videoModal, setVideoModal] = React.useState<number | null>(null);

  const totalPhotos = PHOTOS.length;
  const activePhoto = lightboxIndex !== null ? PHOTOS[lightboxIndex] : null;
  const activeVideo = videoModal !== null ? VIDEOS[videoModal] : null;

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null && videoModal === null) return;
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setVideoModal(null);
        return;
      }
      if (lightboxIndex === null) return;
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => ((i ?? 0) + 1) % totalPhotos);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((i) => ((i ?? 0) - 1 + totalPhotos) % totalPhotos);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, videoModal, totalPhotos]);

  React.useEffect(() => {
    if (lightboxIndex !== null || videoModal !== null) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [lightboxIndex, videoModal]);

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
                  EVENT
                </span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl text-gold-500">
                  GALLERY
                </span>
                <span className="block mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95">
                  MOMENTS &amp;
                </span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-white/95">
                  MEMORIES
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
                A visual walkthrough of competitions, events, award ceremonies
                and student celebrations. Browse photos or watch curated
                highlight videos.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                >
                  HOST YOUR EVENT
                </Link>
                <Link
                  href="/certificates"
                  className="inline-flex items-center justify-center rounded-md border-2 border-gold-500 bg-transparent px-6 py-3 text-sm font-bold tracking-wide text-gold-500 transition hover:bg-gold-500 hover:text-navy-900 active:scale-[0.98]"
                >
                  VIEW CERTIFICATES
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-gold-500/20 via-gold-500/5 to-transparent blur-2xl" />
                <div className="relative h-full w-full grid grid-cols-2 gap-2 p-2 bg-white/5 rounded-2xl">
                  {PHOTOS.slice(0, 4).map((p, i) => (
                    <div
                      key={i}
                      className={`relative overflow-hidden rounded-xl ${
                        i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"
                      }`}
                    >
                      <Image
                        src={p.src}
                        alt={p.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 22vw"
                        priority={i < 2}
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white text-navy-900">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex rounded-full p-1.5 bg-white border border-gray-200 shadow-sm">
              <button
                type="button"
                onClick={() => setTab("photos")}
                aria-pressed={tab === "photos"}
                className={`inline-flex items-center gap-2 px-5 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 ${
                  tab === "photos"
                    ? "bg-gold-500 text-navy-900 shadow-sm"
                    : "text-navy-900 hover:text-gold-600"
                }`}
              >
                <Camera size={15} aria-hidden="true" />
                Photos ({PHOTOS.length})
              </button>
              <button
                type="button"
                onClick={() => setTab("videos")}
                aria-pressed={tab === "videos"}
                className={`inline-flex items-center gap-2 px-5 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 ${
                  tab === "videos"
                    ? "bg-gold-500 text-navy-900 shadow-sm"
                    : "text-navy-900 hover:text-gold-600"
                }`}
              >
                <Film size={15} aria-hidden="true" />
                Videos ({VIDEOS.length})
              </button>
            </div>
          </div>

          {tab === "photos" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
              {PHOTOS.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open: ${photo.title}`}
                  className="group relative block text-left overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-navy-900 text-base sm:text-lg leading-tight mb-1.5 truncate">
                          {photo.title}
                        </h3>
                        <p className="text-sm text-gray-500 leading-snug line-clamp-2">
                          {photo.description}
                        </p>
                      </div>
                      <Award size={18} className="text-gold-500 flex-shrink-0 mt-0.5 opacity-80" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
              {VIDEOS.map((video, idx) => {
                const hasId = !!video.youtubeId;
                return (
                  <div
                    key={idx}
                    className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => setVideoModal(idx)}
                      disabled={!hasId}
                      aria-label={hasId ? `Play: ${video.title}` : "Video not available"}
                      className={`relative block w-full aspect-video overflow-hidden bg-navy-900 text-left ${
                        hasId ? "cursor-pointer" : "cursor-not-allowed"
                      }`}
                    >
                      <div className="absolute inset-0">
                        <Image
                          src={idx % 2 === 0 ? "/images/gallery-placeholder-3.svg" : "/images/gallery-placeholder-4.svg"}
                          alt={video.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover opacity-75"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/30 to-navy-900/10 transition-all duration-300 group-hover:from-navy-900/90" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className={`inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full transition-all duration-300 ${
                            hasId
                              ? "bg-gold-500 text-navy-900 shadow-md shadow-gold-500/25 group-hover:scale-105"
                              : "bg-white/40 text-white/70 backdrop-blur-sm"
                          }`}
                        >
                          <Play size={26} className={hasId ? "ml-1" : "ml-0.5 opacity-70"} aria-hidden="true" />
                        </span>
                      </div>
                      <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-900/80 text-white text-xs font-semibold backdrop-blur">
                        <Clock size={12} aria-hidden="true" />
                        {video.duration}
                      </div>
                      {!hasId && (
                        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-navy-900 text-[11px] font-bold uppercase tracking-wider">
                          Coming Soon
                        </div>
                      )}
                    </button>
                    <div className="p-5 sm:p-6">
                      <h3 className="font-display font-bold text-navy-900 text-lg sm:text-xl leading-tight mb-2">
                        {video.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                        {video.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-12 sm:mt-14 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border-2 border-navy-900 bg-transparent px-8 py-3 text-sm font-bold tracking-wide text-navy-900 transition hover:bg-navy-900 hover:text-white active:scale-[0.98]"
            >
              SHARE YOUR EVENT MOMENTS
              <ArrowRight size={17} className="ml-2" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-900/95 backdrop-blur-md p-4 sm:p-8 animate-fade-in"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X size={22} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => ((i ?? 0) - 1 + totalPhotos) % totalPhotos);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => ((i ?? 0) + 1) % totalPhotos);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>

          <div
            className="relative w-full max-w-5xl animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 shadow-xl">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
            <div className="mt-5 sm:mt-6 text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-500">
                <Camera size={12} aria-hidden="true" />
                Photo {(lightboxIndex ?? 0) + 1} of {totalPhotos}
              </div>
              <h2 className="font-display font-extrabold text-white text-xl sm:text-2xl mb-2 leading-tight">
                {activePhoto.title}
              </h2>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                {activePhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-900/95 backdrop-blur-md p-4 sm:p-8 animate-fade-in"
          onClick={() => setVideoModal(null)}
        >
          <button
            type="button"
            onClick={() => setVideoModal(null)}
            aria-label="Close video"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
          >
            <X size={22} aria-hidden="true" />
          </button>

          <div
            className="relative w-full max-w-4xl animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {activeVideo.youtubeId ? (
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 shadow-xl bg-black">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 shadow-xl bg-navy-900 flex items-center justify-center">
                <div className="text-center px-6 max-w-md">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 text-white/70 mb-5">
                    <Film size={28} aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-extrabold text-white text-xl sm:text-2xl mb-2">
                    Video Not Available Yet
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    This video will be published shortly. Check back soon or
                    reach out to us for more details on this event.
                  </p>
                </div>
              </div>
            )}
            <div className="mt-5 sm:mt-6 text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-500">
                <Film size={12} aria-hidden="true" />
                Video Gallery
              </div>
              <h2 className="font-display font-extrabold text-white text-xl sm:text-2xl mb-2 leading-tight">
                {activeVideo.title}
              </h2>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                {activeVideo.description}
              </p>
            </div>
          </div>
        </div>
      )}

      <section className="bg-gray-50 pb-16 sm:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-navy-900 px-8 py-12 sm:px-12 sm:py-14 text-white shadow-xl">
            <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  <span className="block text-gold-500">
                    HAVE EVENT MOMENTS
                  </span>
                  <span className="block text-white">TO SHARE WITH US?</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed">
                  Participated in a DLS NEXT GEN event and have photos or
                  videos? Get in touch with us to have your moments featured
                  in the official gallery.
                </p>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md bg-gold-500 px-7 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                  >
                    CONTACT US
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-4 relative hidden sm:block">
                <div className="relative h-44 w-full opacity-90">
                  <Image
                    src="/images/gallery-placeholder-1.svg"
                    alt="Event gallery representation"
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
