import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["600", "700", "800"],
});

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
        url: "/logo.png",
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
    images: ["/logo.png"],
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
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  metadataBase: new URL("https://dlsnextgen.com"),
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#02112A",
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
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-white text-navy-800 font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
