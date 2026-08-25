import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DLS Next Gen Contact | School & College Enquiry",
  description:
    "Contact DLS Next Gen to explore competitions and activities for schools and colleges.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "DLS Next Gen Contact | School & College Enquiry",
    description:
      "Contact DLS Next Gen to explore competitions and activities for schools and colleges.",
    url: "https://dlsnextgen.com/contact",
    type: "website",
    images: [
      {
        url: "/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "DLS Next Gen Contact",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DLS Next Gen Contact | School & College Enquiry",
    description:
      "Contact DLS Next Gen to explore competitions and activities for schools and colleges.",
    images: ["/logo.jpeg"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
