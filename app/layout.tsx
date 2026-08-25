import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";

export const metadata: Metadata = {
  title: {
    default: "DLS Next Gen",
    template: "%s | DLS Next Gen",
  },
  description:
    "Competitions, activities and achievements for students and educational institutions.",
  keywords: [
    "DLS Next Gen",
    "student competitions",
    "educational activities",
    "student achievements",
    "school competitions",
    "college events",
    "leaderboard",
    "certificates",
  ],
  authors: [{ name: "DLS Next Gen" }],
  creator: "DLS Next Gen",
  publisher: "DLS Next Gen",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dlsnextgen.com",
    siteName: "DLS Next Gen",
    title: "DLS Next Gen",
    description:
      "Competitions, activities and achievements for students and educational institutions.",
    images: [
      {
        url: "/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "DLS Next Gen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DLS Next Gen",
    description:
      "Competitions, activities and achievements for students and educational institutions.",
    images: ["/logo.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/logo.jpeg",
    shortcut: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
  metadataBase: new URL("https://dlsnextgen.com"),
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1a2f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-navy-800 font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-gold-500 focus:text-navy-900 focus:font-bold focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
