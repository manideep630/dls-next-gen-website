"use client";

import * as React from "react";
import { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Instagram,
  Youtube,
  Facebook,
  Send,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ArrowRight,
  CalendarDays,
  Users,
  Award,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import { createEnquiry } from "@/app/admin/actions";

const COMPETITION_OPTIONS: { value: string; label: string }[] = [
  { value: "", label: "Select One" },
  { value: "drawing", label: "Drawing Competition" },
  { value: "debate", label: "Debate Competition" },
  { value: "quiz", label: "Quiz Competition" },
  { value: "essay", label: "Essay Competition" },
  { value: "elocution", label: "Elocution" },
  { value: "sports", label: "Sports" },
  { value: "cultural", label: "Cultural Activities" },
  { value: "other", label: "Other Competitions" },
  { value: "guidance", label: "Not Sure / Need Guidance" },
];

type FormStatus = "idle" | "submitting" | "success" | "error";

type FormValues = {
  schoolName: string;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  competition: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = {
  schoolName: "",
  contactPerson: "",
  phone: "",
  email: "",
  location: "",
  competition: "",
  message: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.schoolName.trim()) {
    errors.schoolName = "Please enter the institution name.";
  } else if (values.schoolName.trim().length < 3) {
    errors.schoolName = "Institution name must be at least 3 characters.";
  }

  if (!values.contactPerson.trim()) {
    errors.contactPerson = "Please enter a contact person.";
  } else if (values.contactPerson.trim().length < 2) {
    errors.contactPerson = "Contact name must be at least 2 characters.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (!/^[+\d][\d\s\-()]{7,}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (values.email.trim()) {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(values.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
  }

  if (!values.competition) {
    errors.competition = "Please select a competition or guidance option.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter a short message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }

  return errors;
}

export default function ContactPage() {
  const [values, setValues] = React.useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [touched, setTouched] = React.useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [status, setStatus] = React.useState<FormStatus>("idle");
  const [successToken, setSuccessToken] = React.useState<string>("");

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (touched[key]) {
      setErrors(validate({ ...values, [key]: value }));
    }
  };

  const blur = (key: keyof FormValues) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const allTouched = Object.fromEntries(
      (Object.keys(EMPTY_FORM) as (keyof FormValues)[]).map((k) => [k, true])
    ) as Record<keyof FormValues, boolean>;
    setTouched(allTouched);

    const validation = validate(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus("submitting");

    try {
      const res = await createEnquiry({
        institution_name: values.schoolName,
        contact_person: values.contactPerson,
        phone: values.phone,
        email: values.email,
        location: values.location,
        interested_competition: values.competition,
        message: values.message,
      });

      if (!res.ok) {
        console.error("Enquiry submission failed:", res.error);
        setStatus("error");
        return;
      }

      const idSegment = res.data?.id?.split("-")[0]?.toUpperCase() || 
                        Math.random().toString(36).slice(2, 8).toUpperCase();
      const token = "DLS-" + idSegment;
      
      setSuccessToken(token);
      setStatus("success");
      setValues(EMPTY_FORM);
      setTouched({});
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  const FieldError = ({ error }: { error?: string }) =>
    error ? (
      <p className="mt-1.5 text-xs font-semibold text-error-600 leading-snug flex items-start gap-1.5">
        <AlertTriangle size={12} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
        <span>{error}</span>
      </p>
    ) : null;

  return (
    <>
      <section
        aria-labelledby="contact-hero-heading"
        className="relative overflow-hidden bg-navy-900 text-white"
      >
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 py-16 sm:py-20 lg:py-24 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1.5 mb-6">
                <MessageSquare size={14} className="text-gold-500" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">
                  Get In Touch
                </span>
              </div>

              <h1
                id="contact-hero-heading"
                className="font-sans text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl text-white"
              >
                <span className="block">Contact Us</span>
                <span className="block text-gold-500 mt-2">Start Your Journey</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                Looking to conduct competitions and activities at your school
                or college? Share a few details and the DLS NEXT GEN team will
                reach out with structured options and next steps.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a
                  href="tel:+917075220566"
                  aria-label="Call DLS NEXT GEN"
                  className="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                >
                  CALL NOW
                  <Phone size={16} className="ml-2" aria-hidden="true" />
                </a>
                <a
                  href="mailto:workwithdlsnextgen@gmail.com"
                  aria-label="Email DLS NEXT GEN"
                  className="inline-flex items-center justify-center rounded-md border-2 border-white/30 bg-transparent px-6 py-3 text-sm font-bold tracking-wide text-white transition hover:bg-white/10 hover:border-white/60 active:scale-[0.98]"
                >
                  EMAIL US
                  <Mail size={16} className="ml-2" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src="/images/contact-hero.png"
                  alt="Contact DLS Next Gen team to partner on student competitions and activities"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="mb-3 flex items-center justify-center gap-2">
              <span className="h-1 w-16 rounded-full bg-gold-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                Reach Out
              </span>
              <span className="h-1 w-16 rounded-full bg-gold-500" />
            </div>
            <h2 className="font-sans text-3xl font-extrabold text-navy-900 sm:text-4xl lg:text-5xl">
              Submit Your Enquiry
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
              Fill the form below and our team will get back to you within 24–48 hours
              with tailored options for your institution.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
            <div className="lg:col-span-3 order-2 lg:order-1">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
                <div className="mb-7 sm:mb-8">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-2">
                    SUBMIT YOUR DETAILS
                  </div>
                  <h3 className="font-sans text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl lg:text-4xl mb-3">
                    Enquiry Form
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed max-w-xl sm:text-base">
                    Fill in the details below. Submissions are acknowledged and
                    followed up by the DLS NEXT GEN team.
                  </p>
                </div>

                {status === "success" ? (
                  <div className="rounded-2xl border border-success-500/30 bg-success-50 p-6 sm:p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success-100 text-success-600 mb-4 shadow-sm">
                      <CheckCircle2 size={32} aria-hidden="true" />
                    </div>
                    <h3 className="font-sans text-2xl font-extrabold text-navy-900 mb-2 leading-tight sm:text-3xl">
                      Thank You — Enquiry Received!
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 max-w-md mx-auto sm:text-base">
                      Our team will review your enquiry and reach out within
                      24–48 hours. Please keep the reference number handy for
                      future correspondence.
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gold-200 text-navy-900 shadow-sm mb-6">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600">
                        Reference
                      </span>
                      <span className="font-mono font-bold tracking-widest text-navy-900">
                        {successToken || "DLS-XXXXXX"}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="w-full sm:w-auto inline-flex items-center justify-center rounded-md border-2 border-navy-900 bg-transparent px-6 py-3 text-sm font-bold tracking-wide text-navy-900 transition hover:bg-navy-900 hover:text-white active:scale-[0.98]"
                      >
                        Submit Another Enquiry
                      </button>
                      <Link
                        href="/events"
                        className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                      >
                        Explore Events
                        <ArrowRight size={16} className="ml-2" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label className="form-label" htmlFor="schoolName">
                          School / College Name <span className="text-error-600">*</span>
                        </label>
                        <input
                          id="schoolName"
                          type="text"
                          autoComplete="organization"
                          placeholder="e.g. ABC High School"
                          value={values.schoolName}
                          onChange={(e) => update("schoolName", e.target.value)}
                          onBlur={() => blur("schoolName")}
                          aria-invalid={!!errors.schoolName}
                          aria-describedby={errors.schoolName ? "schoolName-error" : undefined}
                          className={`form-input ${
                            errors.schoolName && touched.schoolName
                              ? "border-error-500 focus:border-error-500 focus:ring-error-200"
                              : ""
                          }`}
                        />
                        {touched.schoolName && <FieldError error={errors.schoolName} />}
                      </div>
                      <div>
                        <label className="form-label" htmlFor="contactPerson">
                          Contact Person <span className="text-error-600">*</span>
                        </label>
                        <input
                          id="contactPerson"
                          type="text"
                          autoComplete="name"
                          placeholder="Full name"
                          value={values.contactPerson}
                          onChange={(e) => update("contactPerson", e.target.value)}
                          onBlur={() => blur("contactPerson")}
                          aria-invalid={!!errors.contactPerson}
                          aria-describedby={errors.contactPerson ? "contactPerson-error" : undefined}
                          className={`form-input ${
                            errors.contactPerson && touched.contactPerson
                              ? "border-error-500 focus:border-error-500 focus:ring-error-200"
                              : ""
                          }`}
                        />
                        {touched.contactPerson && <FieldError error={errors.contactPerson} />}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label className="form-label" htmlFor="phone">
                          Phone Number <span className="text-error-600">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="e.g. +91 12345 67890"
                          value={values.phone}
                          onChange={(e) => update("phone", e.target.value)}
                          onBlur={() => blur("phone")}
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? "phone-error" : undefined}
                          className={`form-input ${
                            errors.phone && touched.phone
                              ? "border-error-500 focus:border-error-500 focus:ring-error-200"
                              : ""
                          }`}
                        />
                        {touched.phone && <FieldError error={errors.phone} />}
                      </div>
                      <div>
                        <label className="form-label" htmlFor="email">
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={(e) => update("email", e.target.value)}
                          onBlur={() => blur("email")}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          className={`form-input ${
                            errors.email && touched.email
                              ? "border-error-500 focus:border-error-500 focus:ring-error-200"
                              : ""
                          }`}
                        />
                        {touched.email && <FieldError error={errors.email} />}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label className="form-label" htmlFor="location">
                          Location
                        </label>
                        <input
                          id="location"
                          type="text"
                          autoComplete="address-level2"
                          placeholder="City, State"
                          value={values.location}
                          onChange={(e) => update("location", e.target.value)}
                          onBlur={() => blur("location")}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label className="form-label" htmlFor="competition">
                          Interested Competition <span className="text-error-600">*</span>
                        </label>
                        <select
                          id="competition"
                          value={values.competition}
                          onChange={(e) => update("competition", e.target.value)}
                          onBlur={() => blur("competition")}
                          aria-invalid={!!errors.competition}
                          aria-describedby={errors.competition ? "competition-error" : undefined}
                          className={`form-select ${
                            errors.competition && touched.competition
                              ? "border-error-500 focus:border-error-500 focus:ring-error-200"
                              : ""
                          }`}
                        >
                          {COMPETITION_OPTIONS.map((opt) => (
                            <option key={opt.value || "default"} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        {touched.competition && <FieldError error={errors.competition} />}
                      </div>
                    </div>

                    <div>
                      <label className="form-label" htmlFor="message">
                        Message <span className="text-error-600">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        placeholder="Tell us about your requirements, student count, preferred dates or any questions…"
                        value={values.message}
                        onChange={(e) => update("message", e.target.value)}
                        onBlur={() => blur("message")}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className={`form-textarea ${
                          errors.message && touched.message
                            ? "border-error-500 focus:border-error-500 focus:ring-error-200"
                            : ""
                        }`}
                      />
                      {touched.message && <FieldError error={errors.message} />}
                    </div>

                    {status === "error" && (
                      <div className="rounded-xl border border-error-500/30 bg-error-50 p-4 flex items-start gap-3">
                        <AlertTriangle size={18} className="text-error-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <p className="font-bold text-navy-900 text-sm mb-0.5">
                            Something went wrong
                          </p>
                          <p className="text-sm text-gray-600 leading-snug">
                            Please try again in a moment, or call us directly at the number listed.
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <p className="text-xs text-gray-500 leading-snug max-w-md">
                        By submitting, you agree to be contacted by the DLS NEXT
                        GEN team regarding your enquiry.
                      </p>
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold tracking-wide shadow-md shadow-gold-500/20 transition-all duration-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100 px-8 py-3.5 text-sm"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                            Submitting…
                          </>
                        ) : (
                          <>
                            <Send size={16} aria-hidden="true" />
                            Submit Enquiry
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-2 order-1 lg:order-2 space-y-6">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-2">
                  Get in Touch
                </div>
                <h3 className="font-sans text-2xl font-extrabold text-navy-900 mb-6 leading-tight sm:text-3xl">
                  Contact Information
                </h3>

                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gold-50 text-gold-600 flex-shrink-0 transition group-hover:bg-gold-500 group-hover:text-white">
                      <Phone size={18} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-0.5">
                        Phone
                      </div>
                      <a
                        href="tel:+917075220566"
                        aria-label="Call DLS NEXT GEN"
                        className="font-semibold text-navy-900 text-base leading-snug break-all hover:text-gold-600 transition-colors"
                      >
                        7075220566
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gold-50 text-gold-600 flex-shrink-0">
                      <Mail size={18} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-0.5">
                        Email
                      </div>
                      <a
                        href="mailto:workwithdlsnextgen@gmail.com"
                        aria-label="Email DLS NEXT GEN"
                        className="font-semibold text-navy-900 text-base leading-snug break-all hover:text-gold-600 transition-colors"
                      >
                        workwithdlsnextgen@gmail.com
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gold-50 text-gold-600 flex-shrink-0">
                      <MessageCircle size={18} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-0.5">
                        WhatsApp
                      </div>
                      <a
                        href="https://wa.me/917075220566"
                        aria-label="Chat with DLS NEXT GEN on WhatsApp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-navy-900 text-base leading-snug break-all hover:text-gold-600 transition-colors"
                      >
                        7075220566
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gold-50 text-gold-600 flex-shrink-0">
                      <MapPin size={18} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-0.5">
                        Location
                      </div>
                      <span className="font-semibold text-navy-900 text-base leading-snug break-words">
                        L.B. Nagar, Hyderabad
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-2">
                  Why Partner
                </div>
                <h3 className="font-sans text-2xl font-extrabold text-navy-900 mb-6 leading-tight sm:text-3xl">
                  Quick Benefits
                </h3>

                <ul className="space-y-4">
                  {[
                    { icon: CalendarDays, text: "Structured event formats for institutions" },
                    { icon: Users, text: "Inclusive participation across student levels" },
                    { icon: Award, text: "Premium certificates and recognition" },
                    { icon: MessageSquare, text: "Dedicated point of contact for support" },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <li key={i} className="flex items-start gap-3">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gold-50 text-gold-600 flex-shrink-0">
                          <Icon size={15} aria-hidden="true" />
                        </span>
                        <span className="text-sm font-medium text-navy-900 leading-snug">
                          {item.text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-2">
                  Follow Us
                </div>
                <h3 className="font-sans text-2xl font-extrabold text-navy-900 mb-6 leading-tight sm:text-3xl">
                  Stay Connected
                </h3>

                <div className="flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/dlsnextgen?igsi=MTRlbGlkODdzbTN3aw=="
                    aria-label="Visit DLS NEXT GEN Instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full text-white transition-transform duration-200 hover:scale-105 shadow-md"
                    style={{ backgroundColor: "#E4405F" }}
                  >
                    <Instagram size={19} aria-hidden="true" />
                  </a>

                  <a
                    href="https://www.youtube.com/@dlsnextgen-s"
                    aria-label="Visit DLS NEXT GEN YouTube"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full text-white transition-transform duration-200 hover:scale-105 shadow-md"
                    style={{ backgroundColor: "#FF0000" }}
                  >
                    <Youtube size={19} aria-hidden="true" />
                  </a>

                  <a
                    href="https://www.facebook.com/share/1LpeaeQqJd/"
                    aria-label="Visit DLS NEXT GEN Facebook"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full text-white transition-transform duration-200 hover:scale-105 shadow-md"
                    style={{ backgroundColor: "#1877F2" }}
                  >
                    <Facebook size={19} aria-hidden="true" />
                  </a>

                  <a
                    href="https://wa.me/917075220566"
                    aria-label="Chat with DLS NEXT GEN on WhatsApp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full text-white transition-transform duration-200 hover:scale-105 shadow-md"
                    style={{ backgroundColor: "#25D366" }}
                  >
                    <MessageCircle size={19} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-navy-900 px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20 text-center text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(245,158,11,0.15),transparent_55%),radial-gradient(circle_at_0%_100%,rgba(245,158,11,0.08),transparent_50%)]" />
            <div className="relative">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1.5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">
                  Next Step
                </span>
              </div>
              <h2 className="mx-auto max-w-3xl font-sans text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl text-white">
                Ready to Elevate Your <span className="text-gold-500">Students?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                Whether it&apos;s drawing, debate, sports or cultural events — we bring
                premium competition experiences, certificates and recognition to
                institutions across India.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="tel:+917075220566"
                  aria-label="Call DLS NEXT GEN"
                  className="inline-flex items-center justify-center rounded-md bg-gold-500 px-8 py-3.5 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
                >
                  Speak With Our Team
                  <ChevronRight size={16} className="ml-2" aria-hidden="true" />
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-md border-2 border-white/30 bg-transparent px-8 py-3.5 text-sm font-bold tracking-wide text-white transition hover:bg-white/10 hover:border-white/60 active:scale-[0.98]"
                >
                  Learn About DLS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
