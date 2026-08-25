import Image from "next/image";
import { Container } from "@/components/ui/Container";

const certificates = [
  {
    title: "Participation Certificate",
    image: "/images/certificate-placeholder.svg",
  },
  {
    title: "Winner Certificate",
    image: "/images/certificate-placeholder.svg",
  },
  {
    title: "Appreciation Certificate",
    image: "/images/certificate-placeholder.svg",
  },
];

export default function CertificatesPage() {
  return (
    <div className="bg-white py-20 sm:py-24 lg:py-28">
      <Container size="xl">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase text-navy-900 tracking-wide">
            CERTIFICATES
          </h1>
          <div className="mt-4 mx-auto w-24 h-px bg-gold-500" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.title}
              className="flex flex-col bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden"
            >
              <div className="relative aspect-[4/3] rounded-t-lg overflow-hidden bg-gray-50">
                <Image
                  src={cert.image}
                  alt={`${cert.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col items-center p-6 gap-4">
                <h2 className="font-semibold text-navy-900 text-lg sm:text-xl text-center">
                  {cert.title}
                </h2>
                <button
                  type="button"
                  className="bg-gold-500 text-navy-900 text-sm font-bold rounded-md px-5 py-2"
                >
                  VIEW SAMPLE
                </button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
