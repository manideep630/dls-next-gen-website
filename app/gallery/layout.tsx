import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DLS Next Gen Gallery | Events & Activities",
  description:
    "Explore photos and videos from DLS Next Gen competitions, activities, awards and student achievements.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "DLS Next Gen Gallery | Events & Activities",
    description:
      "Explore photos and videos from DLS Next Gen competitions, activities, awards and student achievements.",
    url: "https://dlsnextgen.com/gallery",
    type: "website",
    images: [
      {
        url: "/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "DLS Next Gen Gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DLS Next Gen Gallery | Events & Activities",
    description:
      "Explore photos and videos from DLS Next Gen competitions, activities, awards and student achievements.",
    images: ["/logo.jpeg"],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
