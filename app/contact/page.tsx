"use client";

import { useState, FormEvent } from "react";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Instagram,
  Youtube,
  Facebook,
} from "lucide-react";

const COMPETITION_OPTIONS: { value: string; label: string }[] = [
  { value: "select", label: "Select One" },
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

type FormValues = {
  schoolName: string;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  competition: string;
  message: string;
};

const EMPTY_FORM: FormValues = {
  schoolName: "",
  contactPerson: "",
  phone: "",
  email: "",
  location: "",
  competition: "",
  message: "",
};

export default function ContactPage() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div className="py-16 sm:py-20 lg:py-24 bg-white">
      <Container size="xl">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-navy-900 tracking-tight font-sans">
            CONTACT / ENQUIRY
          </h1>
          <div className="mt-4 mx-auto w-24 h-0.5 bg-gold-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Input
                      label="School / College Name"
                      placeholder="Enter institution name"
                      value={values.schoolName}
                      onChange={(e) => update("schoolName", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      label="Contact Person"
                      placeholder="Full name"
                      value={values.contactPerson}
                      onChange={(e) => update("contactPerson", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Input
                      type="tel"
                      label="Phone Number"
                      placeholder="e.g. +91 1234567890"
                      value={values.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      label="Email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => update("email", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Input
                      label="Location"
                      placeholder="City, State"
                      value={values.location}
                      onChange={(e) => update("location", e.target.value)}
                    />
                  </div>
                  <div>
                    <Select
                      label="Interested Competition"
                      options={COMPETITION_OPTIONS}
                      value={values.competition}
                      onChange={(e) => update("competition", e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Textarea
                    label="Message"
                    placeholder="Tell us about your requirements or questions…"
                    rows={5}
                    value={values.message}
                    onChange={(e) => update("message", e.target.value)}
                    required
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 rounded-md bg-gold-500 hover:bg-gold-400 text-navy-900 uppercase font-bold shadow-sm transition-all duration-200 active:scale-[0.98]"
                  >
                    SUBMIT ENQUIRY
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 sm:p-8">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Get in Touch
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-navy-900 mb-6 leading-tight">
                Contact Information
              </h2>

              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gold-50 text-gold-600 flex-shrink-0">
                    <Phone size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-0.5">
                      Phone
                    </div>
                    <div className="font-semibold text-navy-900 text-base leading-snug break-all">
                      +91 1234567890
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gold-50 text-gold-600 flex-shrink-0">
                    <Mail size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-0.5">
                      Email
                    </div>
                    <div className="font-semibold text-navy-900 text-base leading-snug break-all">
                      info@dlsnextgen.com
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gold-50 text-gold-600 flex-shrink-0">
                    <MessageCircle size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-0.5">
                      WhatsApp
                    </div>
                    <div className="font-semibold text-navy-900 text-base leading-snug break-all">
                      +91 1234567890
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gold-50 text-gold-600 flex-shrink-0">
                    <MapPin size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-0.5">
                      Location
                    </div>
                    <div className="font-semibold text-navy-900 text-base leading-snug break-words">
                      Hyderabad, Telangana, India
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 sm:p-8">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Follow Us
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-navy-900 mb-6 leading-tight">
                Stay Connected
              </h2>

              <div className="flex items-center gap-4">
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Instagram"
                  className="flex items-center justify-center w-12 h-12 rounded-full text-white transition-transform duration-200 hover:scale-105"
                  style={{ backgroundColor: "#E4405F" }}
                >
                  <Instagram size={20} aria-hidden="true" />
                </a>

                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label="YouTube"
                  className="flex items-center justify-center w-12 h-12 rounded-full text-white transition-transform duration-200 hover:scale-105"
                  style={{ backgroundColor: "#FF0000" }}
                >
                  <Youtube size={20} aria-hidden="true" />
                </a>

                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Facebook"
                  className="flex items-center justify-center w-12 h-12 rounded-full text-white transition-transform duration-200 hover:scale-105"
                  style={{ backgroundColor: "#1877F2" }}
                >
                  <Facebook size={20} aria-hidden="true" />
                </a>

                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label="WhatsApp"
                  className="flex items-center justify-center w-12 h-12 rounded-full text-white transition-transform duration-200 hover:scale-105"
                  style={{ backgroundColor: "#25D366" }}
                >
                  <MessageCircle size={20} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
