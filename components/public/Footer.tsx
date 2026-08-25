import * as React from "react";
import Link from "next/link";
import {
  Instagram,
  Youtube,
  Facebook,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Logo } from "./Logo";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/events", label: "Events" },
  { href: "/leaderboard", label: "Leaderboard" },
];

const USEFUL_LINKS = [
  { href: "/gallery", label: "Gallery" },
  { href: "/certificates", label: "Certificates" },
  { href: "/contact", label: "Contact Us" },
];

const SOCIAL_LINKS = [
  {
    href: "https://instagram.com",
    label: "Instagram",
    icon: Instagram,
    hover: "hover:bg-[#E4405F]",
  },
  {
    href: "https://youtube.com",
    label: "YouTube",
    icon: Youtube,
    hover: "hover:bg-[#FF0000]",
  },
  {
    href: "https://facebook.com",
    label: "Facebook",
    icon: Facebook,
    hover: "hover:bg-[#1877F2]",
  },
  {
    href: "https://whatsapp.com",
    label: "WhatsApp",
    icon: MessageCircle,
    hover: "hover:bg-[#25D366]",
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-navy-800 border-t border-gray-200">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="lg:col-span-1">
            <div className="mb-5">
              <Logo href="/" showText={true} inverse={false} />
            </div>
            <p className="text-sm text-navy-700/80 leading-relaxed mb-6 max-w-sm">
              Inspiring students through competitions and activities. Building a
              brighter future together.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-gold-600 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3" aria-label="Quick links">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center text-sm text-navy-700/90 transition-colors duration-200 hover:text-gold-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-gold-600 mb-5">
              Useful Links
            </h3>
            <ul className="space-y-3" aria-label="Useful links">
              {USEFUL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center text-sm text-navy-700/90 transition-colors duration-200 hover:text-gold-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-gold-600 mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4" aria-label="Contact information">
              <li>
                <a
                  href="tel:+911234567890"
                  className="flex items-center gap-3 text-sm text-navy-700/90 transition-colors hover:text-gold-600"
                >
                  <Phone size={16} className="text-gold-600 flex-shrink-0" aria-hidden="true" />
                  +91 1234567890
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@dlsnextgen.com"
                  className="flex items-center gap-3 text-sm text-navy-700/90 transition-colors hover:text-gold-600"
                >
                  <Mail size={16} className="text-gold-600 flex-shrink-0" aria-hidden="true" />
                  info@dlsnextgen.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="text-gold-600 flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-sm text-navy-700/90 leading-relaxed">
                  Hyderabad, Telangana, India
                </span>
              </li>
            </ul>

            <div className="mt-7">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-gold-600 mb-4">
                Follow Us
              </h4>
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={
                        "flex items-center justify-center w-9 h-9 rounded-full bg-navy-800 text-white transition-all duration-200 hover:-translate-y-0.5 hover:text-white " +
                        social.hover
                      }
                    >
                      <Icon size={16} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="py-5 border-t border-gray-200 text-center">
          <p className="text-xs text-navy-700/70">
            &copy; {currentYear} DLS Next Gen. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
