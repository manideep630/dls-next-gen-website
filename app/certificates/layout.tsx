import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DLS Next Gen Certificates | Recognition & Achievement",
  description:
    "Explore sample participation, winner and appreciation certificates provided by DLS Next Gen.",
  alternates: {
    canonical: "/certificates",
  },
  openGraph: {
    title: "DLS Next Gen Certificates | Recognition & Achievement",
    description:
      "Explore sample participation, winner and appreciation certificates provided by DLS Next Gen.",
    url: "https://dlsnextgen.com/certificates",
    type: "website",
    images: [
      {
        url: "/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "DLS Next Gen Certificates",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DLS Next Gen Certificates | Recognition & Achievement",
    description:
      "Explore sample participation, winner and appreciation certificates provided by DLS Next Gen.",
    images: ["/logo.jpeg"],
  },
};

export default function CertificatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
