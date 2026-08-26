import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "Administrative dashboard for managing events, leaderboard, gallery, certificates and enquiries on the DLS Next Gen platform.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      "max-image-preview": "none",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/admin",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dlsnextgen.com/admin",
    siteName: "DLS Next Gen",
    title: "Admin Dashboard | DLS Next Gen",
    description:
      "Administrative dashboard for managing events, leaderboard, gallery, certificates and enquiries on the DLS Next Gen platform.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "DLS Next Gen Admin Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Admin Dashboard | DLS Next Gen",
    description:
      "Administrative dashboard for managing events, leaderboard, gallery, certificates and enquiries on the DLS Next Gen platform.",
    images: ["/logo.png"],
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
