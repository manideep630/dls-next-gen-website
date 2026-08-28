import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Admin Login",
  description:
    "Secure administrator sign-in for the DLS Next Gen management dashboard.",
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
    canonical: "/admin/login",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dlsnextgen.com/admin/login",
    siteName: "DLS Next Gen",
    title: "Admin Login | DLS Next Gen",
    description:
      "Secure administrator sign-in for the DLS Next Gen management dashboard.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "DLS Next Gen Admin Login",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Admin Login | DLS Next Gen",
    description:
      "Secure administrator sign-in for the DLS Next Gen management dashboard.",
    images: ["/logo.png"],
  },
};

export default function AdminLoginLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
