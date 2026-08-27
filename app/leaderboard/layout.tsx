import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DLS Next Gen Leaderboard | Top Performers",
  description:
    "Explore top performers recognized by DLS Next Gen across schools, intermediate and undergraduate categories.",
  alternates: {
    canonical: "/leaderboard",
  },
  openGraph: {
    title: "DLS Next Gen Leaderboard | Top Performers",
    description:
      "Explore top performers recognized by DLS Next Gen across schools, intermediate and undergraduate categories.",
    url: "https://dlsnextgen.com/leaderboard",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "DLS Next Gen Leaderboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DLS Next Gen Leaderboard | Top Performers",
    description:
      "Explore top performers recognized by DLS Next Gen across schools, intermediate and undergraduate categories.",
    images: ["/logo.png"],
  },
};

export default function LeaderboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
