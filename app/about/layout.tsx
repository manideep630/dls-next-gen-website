import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About DLS Next Gen | Student Competitions & Activities",
  description:
    "Learn about DLS Next Gen and its mission to empower students through competitions, activities and meaningful recognition programs.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About DLS Next Gen | Student Competitions & Activities",
    description:
      "Learn about DLS Next Gen and its mission to empower students through competitions, activities and meaningful recognition programs.",
    url: "https://dlsnextgen.com/about",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "About DLS Next Gen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About DLS Next Gen | Student Competitions & Activities",
    description:
      "Learn about DLS Next Gen and its mission to empower students through competitions, activities and meaningful recognition programs.",
    images: ["/logo.png"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
