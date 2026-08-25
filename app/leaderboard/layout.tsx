import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DLS Next Gen Leaderboard | Top Performers",
  description:
    "Explore top performers recognized by DLS Next Gen across schools, intermediate, undergraduate and degree categories.",
  alternates: {
    canonical: "/leaderboard",
  },
  openGraph: {
    title: "DLS Next Gen Leaderboard | Top Performers",
    description:
      "Explore top performers recognized by DLS Next Gen across schools, intermediate, undergraduate and degree categories.",
    url: "https://dlsnextgen.com/leaderboard",
    type: "website",
    images: [
      {
        url: "/logo.jpeg",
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
      "Explore top performers recognized by DLS Next Gen across schools, intermediate, undergraduate and degree categories.",
    images: ["/logo.jpeg"],
  },
};

export default function LeaderboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
